/**
   * Formulário de Feedback & Perguntas (Envio direto para e-mail sem preflight CORS)
   */
  function initFeedbackForm() {
    if (!feedbackFormEl || !feedbackStateEl) return;

    const DEST_EMAIL = "katrynedlopes@gmail.com";
    const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${DEST_EMAIL}`;

    // Preenche a lista de estados no select
    const sortedStates = Object.values(STATES_DATABASE).sort((a, b) => a.nome.localeCompare(b.nome));
    sortedStates.forEach(st => {
      const opt = document.createElement("option");
      opt.value = st.uf;
      opt.textContent = `${st.nome} (${st.uf})`;
      feedbackStateEl.appendChild(opt);
    });

    function buildFormattedPayload() {
      const tipo = feedbackTypeEl?.value || "Feedback";
      const ufVal = feedbackStateEl?.value || "Geral";
      const ufLabel = ufVal === "Geral" ? "Brasil (Geral)" : `${STATES_DATABASE[ufVal]?.nome || ufVal} (${ufVal})`;
      const nome = feedbackNameEl?.value.trim() || "Visitante / Anônimo";
      const email = feedbackEmailEl?.value.trim() || "";
      const msg = feedbackMessageEl?.value.trim() || "";

      const subject = `[Mapa Saneamento UFJF] ${tipo} - ${ufLabel}`;
      const bodyText = [
        `Assunto: ${tipo}`,
        `Estado/Região: ${ufLabel}`,
        `Nome: ${nome}`,
        email ? `E-mail para resposta: ${email}` : null,
        "",
        "Mensagem / Pergunta:",
        msg
      ].filter(Boolean).join("\n");

      return { tipo, ufLabel, nome, email, msg, subject, bodyText };
    }

    function showStatus(text) {
      if (!feedbackStatusEl) return;
      feedbackStatusEl.textContent = text;
      feedbackStatusEl.classList.add("visible");
    }

    function openMailto(subject, bodyText) {
      const mailtoUrl = `mailto:${DEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
    }

    // Envio via fetch com FormData (evita preflight OPTIONS com JSON)
    feedbackFormEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const { tipo, ufLabel, nome, email, msg, subject, bodyText } = buildFormattedPayload();
      if (!msg) {
        feedbackMessageEl?.focus();
        return;
      }

      if (window.location.protocol === "file:") {
        openMailto(subject, bodyText);
        showStatus(`Abrindo seu aplicativo de e-mail para enviar para ${DEST_EMAIL}...`);
        return;
      }

      const originalBtnHtml = feedbackSubmitBtn ? feedbackSubmitBtn.innerHTML : "";
      if (feedbackSubmitBtn) {
        feedbackSubmitBtn.disabled = true;
        feedbackSubmitBtn.innerHTML = "<span>⏳ Enviando...</span>";
      }

      try {
        const formData = new FormData();
        formData.append("_subject", subject);
        formData.append("_template", "table");
        formData.append("_captcha", "false");
        formData.append("Assunto", tipo);
        formData.append("Estado", ufLabel);
        formData.append("Nome", nome);
        formData.append("Mensagem", msg);

        if (email) {
          formData.append("email", email);
          formData.append("_replyto", email);
        }

        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: "POST",
          body: formData,
          headers: {
            "Accept": "application/json"
          }
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        showStatus(`✓ Mensagem enviada para ${DEST_EMAIL}! Se for o primeiro envio, confirme a ativação na caixa de entrada.`);
        if (feedbackMessageEl) feedbackMessageEl.value = "";
      } catch {
        openMailto(subject, bodyText);
        showStatus(`Não foi possível enviar automaticamente; abrimos seu aplicativo de e-mail para enviar para ${DEST_EMAIL}.`);
      } finally {
        if (feedbackSubmitBtn) {
          feedbackSubmitBtn.disabled = false;
          feedbackSubmitBtn.innerHTML = originalBtnHtml;
        }
      }
    });

    // Botão opcional para abrir diretamente no app de e-mail padrão
    if (mailtoFeedbackBtn) {
      mailtoFeedbackBtn.addEventListener("click", () => {
        const { msg, subject, bodyText } = buildFormattedPayload();
        if (!msg) {
          feedbackMessageEl?.focus();
          return;
        }
        openMailto(subject, bodyText);
        showStatus(`Abrindo seu aplicativo de e-mail para enviar para ${DEST_EMAIL}.`);
      });
    }

    // Copiar mensagem formatada para área de transferência
    if (copyFeedbackBtn) {
      copyFeedbackBtn.addEventListener("click", async () => {
        const { msg, subject, bodyText } = buildFormattedPayload();
        if (!msg) {
          feedbackMessageEl?.focus();
          return;
        }
        const fullText = `${subject}\n\n${bodyText}`;
        try {
          await navigator.clipboard.writeText(fullText);
          showStatus(`✓ Mensagem copiada! Você pode colá-la para enviar para ${DEST_EMAIL}.`);
        } catch {
          showStatus("Selecione e copie o texto da mensagem acima para enviar.");
        }
      });
    }
  }
