/**
 * Banco de Dados de Normativos, Padrões Ambientais e Indicadores do SINISA
 * Pesquisa: Normativos e padrões de lançamento e reúso de esgotos sanitários tratados
 * Autora: Katryne Karla Dutra Lopes
 * Universidade Federal de Juiz de Fora (UFJF) - Engenharia Sanitária e Ambiental (ESA)
 */

const PARAM_DEFINITIONS = {
  SST: {
    sigla: "SST",
    nome: "Sólidos Suspensos Totais",
    unidade: "mg/L",
    descricao: "Partículas sólidas retidas por filtro. Indicador de turbidez e carga física."
  },
  Ssed: {
    sigla: "Ssed",
    nome: "Sólidos Sedimentáveis",
    unidade: "mL/L",
    descricao: "Volume de sólidos decantáveis após 1h de repouso em cone Imhoff."
  },
  DQO: {
    sigla: "DQO",
    nome: "Demanda Química de Oxigênio",
    unidade: "mg/L O₂",
    descricao: "Oxigênio consumido na oxidação química total de matéria orgânica e inorgânica."
  },
  DBO: {
    sigla: "DBO",
    nome: "Demanda Bioquímica de Oxigênio (5d, 20°C)",
    unidade: "mg/L O₂",
    descricao: "Oxigênio consumido por bactérias para degradar a matéria orgânica em 5 dias."
  },
  N_NH4: {
    sigla: "N-NH₄⁺",
    nome: "Nitrogênio Amoniacal",
    unidade: "mg/L N",
    descricao: "Nitrogênio presente na forma de amônia. Tóxico para vida aquática e causa eutrofização."
  },
  Ptotal: {
    sigla: "P total",
    nome: "Fósforo Total",
    unidade: "mg/L P",
    descricao: "Nutriente limitante. Excesso gera proliferação de algas (eutrofização)."
  },
  Coliformes: {
    sigla: "Coliformes / E. coli",
    nome: "Coliformes Termotolerantes / E. coli",
    unidade: "UFC/100 mL",
    descricao: "Bactérias de origem fecal indicadoras de risco sanitário e contaminação microbiológica."
  },
  Turbidez: {
    sigla: "Turbidez",
    nome: "Turbidez",
    unidade: "uT",
    descricao: "Grau de dispersão de luz na água por partículas em suspensão."
  },
  Helmintos: {
    sigla: "Ovos de helmintos",
    nome: "Ovos Viáveis de Helmintos",
    unidade: "Ovos/L",
    descricao: "Parasitas intestinais. Devem estar ausentes no reúso não potável seguro."
  },
  Cloro_Residual: {
    sigla: "Cloro Residual",
    nome: "Cloro Residual Livre",
    unidade: "mg/L Cl₂",
    descricao: "Desinfetante residual livre para evitar repenetração de patógenos."
  },
  N_total: {
    sigla: "N total",
    nome: "Nitrogênio Total",
    unidade: "mg/L N",
    descricao: "Soma das formas de nitrogênio (orgânico, amoniacal, nitrito e nitrato)."
  },
  Nitrito: {
    sigla: "Nitrito",
    nome: "Nitrito",
    unidade: "mg/L N",
    descricao: "Forma intermediária do nitrogênio, tóxica para o consumo humano em concentrações elevadas."
  },
  Nitrato: {
    sigla: "Nitrato",
    nome: "Nitrato",
    unidade: "mg/L N",
    descricao: "Forma oxidada do nitrogênio, indicadora de contaminação de águas subterrâneas."
  },
  pH: {
    sigla: "pH",
    nome: "Potencial Hidrogeniônico",
    unidade: "-",
    descricao: "Medida de acidez ou alcalinidade do meio."
  },
  Oleos_graxas: {
    sigla: "Óleos e graxas",
    nome: "Óleos e Graxas",
    unidade: "mg/L",
    descricao: "Substâncias orgânicas apolares que prejudicam a infiltração e a qualidade do solo e da água."
  },
  Condutividade: {
    sigla: "Condutividade elétrica",
    nome: "Condutividade Elétrica",
    unidade: "µS/cm ou dS/m",
    descricao: "Capacidade de conduzir corrente elétrica, relacionada à concentração de sais dissolvidos."
  },
  RAS: {
    sigla: "RAS",
    nome: "Razão de Adsorção de Sódio",
    unidade: "-",
    descricao: "Relação entre sódio e cálcio/magnésio; indica risco de sodificação do solo."
  },
  SDT: {
    sigla: "SDT",
    nome: "Sólidos Dissolvidos Totais",
    unidade: "mg/L",
    descricao: "Concentração total de substâncias dissolvidas na água."
  },
  Cloreto: {
    sigla: "Cloreto",
    nome: "Cloreto",
    unidade: "mg/L",
    descricao: "Íon associado à salinidade; limita usos da água e pode afetar o solo e as plantas."
  }
};

const BRASIL_DATA = {
  nome: "Brasil",
  sinisa: {
    ies0001: 62,
    ies2004: 85
  },
  lancamento: {
    norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
    link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
    modalidade: "Águas superficiais",
    descricao: "Dispõe sobre as condições e padrões de lançamento de efluentes, complementa e altera a Resolução nº 357, de 17 de março de 2005, do Conselho Nacional do Meio Ambiente-CONAMA.",
    parametros: {
      SST: "-",
      Ssed: "≤ 1 mL/L",
      DQO: "-",
      DBO: "≤ 120 mg/L ou remoção ≥ 60%",
      N_NH4: "-",
      Ptotal: "-",
      Coliformes: "-"
    }
  },
  infiltracao: {
    norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008",
    link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545",
    modalidade: "Águas subterrâneas",
    descricao: "Dispõe sobre a classificação e diretrizes ambientais para o enquadramento das águas subterrâneas e dá outras providências.",
    parametros: {
      SST: "-",
      Ssed: "-",
      DQO: "-",
      DBO: "-",
      N_NH4: "-",
      Ptotal: "-",
      Coliformes: "Consumo humano: E. coli e CTT ausentes em 100 mL\nDessedentação animal: E. coli e CTT ≤ 200 NMP/100 mL\nIrrigação: -\nRecreação:  E. coli ≤ 800 NMP/100 mL e CTT ≤ 1.000 NMP/100 mL",
      N_total: "-",
      Nitrito: "Consumo humano: ≤ 1 mg/L N\nDessedentação animal: ≤ 10 mg/L N\nIrrigação: ≤ 1 mg/L N\nRecreação: ≤ 1 mg/L N",
      Nitrato: "Consumo humano: ≤ 10 mg/L N\nDessedentação animal: ≤ 90 mg/L N\nIrrigação: -\nRecreação: ≤ 10 mg/L N",
      pH: "-",
      Oleos_graxas: "-",
      Condutividade: "-",
      RAS: "-",
      SDT: "Consumo humano: ≤ 1.000 mg/L",
      Cloreto: "Consumo humano: ≤ 250 mg/L\nDessedentação animal: -\nIrrigação: 100 a 700 mg/L\nRecreação: ≤ 400 mg/L"
    },
    complementar: [
      {
        norma: "RESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo",
        descricao: "Dispõe sobre critérios e valores orientadores de qualidade do solo quanto à presença de substâncias químicas e estabelece diretrizes para o gerenciamento ambiental de áreas contaminadas por essas substâncias em decorrência de atividades antrópicas.",
        parametros: {
          N_total: "-",
          Nitrito: "-",
          Nitrato: "Águas subterrâneas:\n10 mg/L N - Valor de investigação",
          N_NH4: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      }
    ]
  },
  reuso: {
    norma: "Minuta Limpa RESOLUÇÃO CONJUNTA CNRH/CONAMA Nº 001, DE XX DE XXXXXXX DE 2026Resolução aprovada, porém não publicada. Aguardar publicação oficial para uso efetivo.",
    link: "https://integracao-my.sharepoint.com/personal/cnrh_integracao_gov_br/_layouts/15/onedrive.aspx?ga=1&LOF=1&id=%2Fpersonal%2Fcnrh_integracao_gov_br%2FDocuments%2FReunioes%20Plenarias%20CNRH%2F61%C2%AA%20Reuni%C3%A3o%20Extraordin%C3%A1ria%20-%2001%2E09%2E26%2FMinuta%20Resolu%C3%A7%C3%A3o%20CONAMA%20e%20CNRH%20-%20CTAJ%20Limpa%2Epdf&parent=%2Fpersonal%2Fcnrh_integracao_gov_br%2FDocuments%2FReunioes%20Plenarias%20CNRH%2F61%C2%AA%20Reuni%C3%A3o%20Extraordin%C3%A1ria%20-%2001%2E09%2E26",
    modalidade: "Reúso (não potável)",
    descricao: "Estabelece modalidades, diretrizes, critérios gerais e parâmetros mínimos de qualidade para a prática de reúso direto não potável de água proveniente de efluente sanitário tratado em estações de tratamento de esgoto de sistemas públicos de esgotamento sanitário.",
    parametros: {
      Turbidez: "Conforme a modalidade:\nUrbano: ≤ 5 UNT (Irrestrito) e ≤ 10 UNT (Restrito)\nAquicultura: ≤ 40 UNT",
      DQO: "-",
      DBO: "Conforme a modalidade:\nUrbano: ≤ 10 mg/L (Irrestrito) e ≤ 30 mg/L (Restrito)\nAgrícola: ≤ 25 mg/L",
      Coliformes: "Conforme a modalidade:\nUrbano: ≤ 10² UFC/100 mL (Irrestrito)\n≤ 10³ UFC/100 mL (Restrito)\nAgrícola: ≤ 10 NMP/100 mL (Classe A)\n≤ 100 NMP/100 mL (Classe B)\n≤ 1.000 NMP/100 mL (Classes C e D)\nAmbiental: ≤ 10⁴ NMP/100 mL\nAquicultura: ≤ 10³ UFC/100 mL",
      Helmintos: "Conforme a modalidade:\nUrbano, agrícola e aquicultura: ≤ 1 ovo/L\nAquicultura - ovos viáveis de tremátodos: < 1",
      Cloro_Residual: "Urbano (irrestrito e restrito): 1,0 a 2,0 mg/L",
      SST: "Agrícola: ≤ 35 mg/L",
      Condutividade: "Agrícola e ambiental: ≤ 3,0 dSm⁻¹"
    }
  }
};

const STATES_DATABASE = {
  MG: {
      uf: "MG",
      nome: "Minas Gerais",
      regiao: "Sudeste",
      capital: "Belo Horizonte",
      sinisa: {
        ies0001: 80,
        ies2004: 80
      },
      lancamento: {
        norma: "DELIBERAÇÃO NORMATIVA CONJUNTA COPAM-CERH/MG nº 8, de 21 de novembro de 2022.",
        link: "https://www.siam.mg.gov.br/sla/download.pdf?idNorma=56521",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre a classificação dos corpos de água e diretrizes ambientais para o seu enquadramento, bem como estabelece as condições e padrões de lançamento de efluentes, e dá outras providências.",
        parametros: {
          SST: "≤ 100 mg/L\n≤ 150 mg/L em lagoas de estabilização",
          Ssed: "≤ 1 mL/L\nVirtualmente ausentes em lagos e lagoas",
          DQO: "≤ 180 mg/L ou remoção ≥ 55% e média anual ≥ 65%",
          DBO: "≤ 60 mg/L ou remoção ≥ 60% e média anual ≥ 70%",
          N_NH4: "≤ 20 mg/L",
          Ptotal: "Sem limite no efluente.\nClasse 2:\nAmbiente lótico: ≤ 0,1 mg/L\nAmbiente intermediário: ≤ 0,050 mg/L\nAmbiente lêntico: ≤ 0,030 mg/L",
          Coliformes: "Sem limite no efluente.\nClasse 2:\n≤ 1.000 NMP/100 mL"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Deliberação Normativa CERH-MG nº 65, de 18 de junho de 2020\nReúso (não potável proveniente de ETE)",
        link: "https://www.siam.mg.gov.br/sla/download.pdf?idNorma=52040",
        modalidade: "Reúso (não potável proveniente de ETE)",
        descricao: "Estabelece diretrizes, modalidades e procedimentos para o reúso direto de água não potável, proveniente de Estações de Tratamento de Esgotos Sanitários (ETE) de sistemas públicos e privados e dá outras providências.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "Conforme a modalidade:\nAgrossilvipastoril amplo: ≤ 10⁴ NMP/100 mL\nAgrossilvipastoril limitado: ≤ 10⁶ NMP/100 mL\nUrbano amplo: ≤ 10³ NMP/100 mL\nUrbano limitado: ≤ 10⁴ NMP/100 mL - Desobstrução de galerias e redes: ≤ 10⁷ NMP/100 mL\nAmbiental: ≤ 10⁶ NMP/100 mL",
          Helmintos: "≤ 1 ovo/L",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "Agrossilvipastoril: ≥ 500 µS/cm"
        }
      }
    },

  SP: {
      uf: "SP",
      nome: "São Paulo",
      regiao: "Sudeste",
      capital: "São Paulo",
      sinisa: {
        ies0001: 91.8,
        ies2004: 78.5
      },
      lancamento: {
        norma: "DECRETO nº 8.468, de 08 de setembro de 1976\nDECISÃO DE DIRETORIA nº 112-E, de 09 de abril de 2013",
        link: "https://admin.cms.sp.gov.br/dx/api/dam/v1/collections/c56c18ac-60c4-4ffd-ae44-54536725d05f/items/23909ebf-41e8-456a-918b-7ad49cad8205/renditions/1396d47c-52f8-4298-aa07-0013450c7c95?binary=true\n\nhttps://admin.cms.sp.gov.br/dx/api/dam/v1/collections/c56c18ac-60c4-4ffd-ae44-54536725d05f/items/fff10a81-0332-4abb-b29d-cbad4602e1df/renditions/2459673e-1fce-47ee-8db2-753baf3b1726?binary=true",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre a prevenção e o controle da poluição do meio ambiente.\nDispõe sobre o estabelecimento dos valores limites do parâmetro Escherichia coli (E.coli), para avaliação da qualidade dos corpos de águas do território do Estado de São Paulo.",
        parametros: {
          SST: "-",
          Ssed: "≤ 1 mL/L",
          DQO: "-",
          DBO: "≤ 60 mg/L ou remoção ≥ 80%",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "Sem limite no efluente.\nClasse 2:\n≤ 6.000 NMP/100 mL"
        }
      },
      infiltracao: {
        norma: "DECISÃO DE DIRETORIA nº 195-E, de 23 de novembro de 2005",
        link: "https://admin.cms.sp.gov.br/files/Estadual_1/tabela_valores_2005.pdf",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Dispõe sobre a aprovação dos Valores Orientadores para Solos e Águas Subterrâneas no Estado de São Paulo – 2005, em substituição aos Valores Orientadores de 2001, e dá outras providências.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "Águas subterrâneas:\n10 mg/L N - Valor de investigação",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução Conjunta SES/SIMA nº 01, de 13 de fevereiro de 2020\nReúso (não potável proveniente de ETE)",
        link: "https://smastr16.blob.core.windows.net/legislacao/Resolucoes_conjuntas/Resolucao_SIMA_SES_01_2020.pdf",
        modalidade: "Reúso (não potável proveniente de ETE)",
        descricao: "Disciplina o reúso direto não potável de água, para fins urbanos, proveniente de Estações de Tratamento de Esgoto Sanitário e dá providências correlatas.",
        parametros: {
          Turbidez: "Conforme a categoria:\nClasse A: ≤ 2 UNT ou ≤ 0,2 para sistema de\nfiltração por membrana\nClasse B: -",
          DQO: "-",
          DBO: "Classe A: ≤ 10 mg/L\nClasse B: ≤ 30 mg/L",
          Coliformes: "Conforme a categoria:\nClasse A: Não detectáveis\nClasse B: ≤ 200 UFC/100 mL e E. coli ≤ 120 UFC/100 mL",
          Helmintos: "Conforme a categoria:\nClasse A: < 1 ovo/L ou Ascaris < 0,1 ovo/L\nClasse B: 1 ovo/L ou Ascaris 0,1 ovo/L",
          Cloro_Residual: "Conforme a categoria:\nClasses A: ≥ 1 mg/L ou ≥ 0,5 mg/L com filtração por membrana\nClasse B: ≥ 1 mg/L",
          SST: "Conforme a categoria:\nClasse A:≤ 0,5 mg/L para sistema de\nfiltração por membrana\nClasse B: ≤ 30 mg/L",
          Condutividade: "Conforme a categoria:\nClasse A: ≤ 0,7 dSm⁻¹\nClasse B: ≤ 3,0 dSm⁻¹"
        }
      }
    },

  RJ: {
      uf: "RJ",
      nome: "Rio de Janeiro",
      regiao: "Sudeste",
      capital: "Rio de Janeiro",
      sinisa: {
        ies0001: 69.2,
        ies2004: 68.1
      },
      lancamento: {
        norma: "RESOLUÇÃO CONEMA nº 90, de 08 de fevereiro de 2021.",
        link: "https://www.inea.rj.gov.br/wp-content/uploads/2021/03/NOP-INEA-45.pdf",
        modalidade: "Águas superficiais",
        descricao: "Aprova a NOP-INEA-45, que estabelece critérios e padrões de lançamento de esgoto sanitário.",
        parametros: {
          SST: "Conforme a carga orgânica bruta (kg DBO/dia):\n≤ 110 mg/L (C < 20)\n≤ 80 mg/L (20 < C < 60)\n≤ 60 mg/L (60 < C < 80)\n≤ 40 mg/L (C > 80)",
          Ssed: "≤ 1 mL/L\nAusentes em lagos, lagunas e lagoas",
          DQO: "-",
          DBO: "Conforme a carga orgânica bruta (kg DBO/dia):\n≤ 120 mg/L (C < 20)\n≤ 90 mg/L (20 < C < 60)\n≤ 60 mg/L (60 < C < 80)\n≤ 40 mg/L (C > 80)",
          N_NH4: "Ambiente lótico: ≤ 20 mg N/L\nAmbiente lêntico: ≤ 10 mg N/L\nValores maiores podem ser autorizados",
          Ptotal: "Ambiente lótico: ≤ 4,0 mg P/L\nAmbiente lêntico: ≤ 1 mg P/L",
          Coliformes: "Sem limite no efluente.\nClasse 2:\n≤ 1.000 NMP/100 mL"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  PR: {
      uf: "PR",
      nome: "Paraná",
      regiao: "Sul",
      capital: "Curitiba",
      sinisa: {
        ies0001: 77.5,
        ies2004: 86
      },
      lancamento: {
        norma: "RESOLUÇÃO SEMA nº 21, de 22 de abril de 2009",
        link: "https://www.legisweb.com.br/legislacao/?id=144291",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre licenciamento ambiental, estabelece condições e padrões ambientais e dá outras providências, para empreendimentos de saneamento.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "≤ 225 mg/L",
          DBO: "≤ 90 mg/L",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução CERH nº 22, de 19 de junho de 2023\nReúso (não potável proveniente de ETE)",
        link: "https://www.legislacao.pr.gov.br/legislacao/listarAtosAno.do?action=exibir&codAto=303164&indice=1&totalRegistros=4&anoSpan=2024&anoSelecionado=2023&mesSelecionado=0&isPaginado=true",
        modalidade: "Reúso (não potável proveniente de ETE)",
        descricao: "Estabelece diretrizes e critérios gerais para reúso de água proveniente de efluentes tratados de origem sanitária ou industrial, para fins urbanos, agrícolas, florestais, ambientais e industriais no Paraná.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "≤ 60 mg/L para reúso Agrícola/florestal\n≤ 15 mg/L para Reúso indireto em corpo classe 4",
          Coliformes: "Conforme a categoria:\nClasse A: ≤ 200 UFC/100 mL\nClasse B: ≤ 1.000 NMP/100 mL",
          Helmintos: "≤ 1 ovo/L",
          Cloro_Residual: "Conforme a categoria:\nClasse A: 0,5 < CRT < 2 mg/L\nClasse B: 0,5 < CRT < 2 mg/L",
          SST: "-",
          Condutividade: "Todas as categorias: ≤ 3.200 µS/cm"
        }
      }
    },

  RS: {
      uf: "RS",
      nome: "Rio Grande do Sul",
      regiao: "Sul",
      capital: "Porto Alegre",
      sinisa: {
        ies0001: 36.8,
        ies2004: 81.2
      },
      lancamento: {
        norma: "RESOLUÇÃO CONSEMA nº 355/2017",
        link: "https://www.sema.rs.gov.br/upload/arquivos/201707/19110149-355-2017-criterios-e-padroes-de-emissao-de-efluentes-liquidos.pdf",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre os critérios e padrões de emissão de efluentes líquidos para as fontes geradoras que lancem seus efluentes em águas superficiais no Estado do Rio Grande do Sul.",
        parametros: {
          SST: "Conforme faixa de vazão do efluente (m³/d)\n≤ 140 mg/L (Q < 200)\n≤ 100 mg/L (200 ≤ Q < 500)\n≤ 80 mg/L (500 ≤ Q < 1.000)\n≤ 70 mg/L (1.000 ≤ Q < 2.000)\n≤ 60 mg/L (2.000 ≤ Q < 10.000)\n≤ 50 mg/L (Q ≥ 10.000)",
          Ssed: "≤ 1 mL/L",
          DQO: "Conforme faixa de vazão do efluente (m³/d)\n≤ 330 mg/L (Q < 200)\n≤ 300 mg/L (200 ≤ Q < 500)\n≤ 260 mg/L (500 ≤ Q < 1.000)\n≤ 200 mg/L (1.000 ≤ Q < 2.000)\n≤ 180 mg/L (2.000 ≤ Q < 10.000)\n≤ 150 mg/L (Q ≥ 10.000)",
          DBO: "Conforme faixa de vazão do efluente (m³/d)\n≤ 120 mg/L (Q < 200)\n≤ 100 mg/L (200 ≤ Q < 500)\n≤ 80 mg/L (500 ≤ Q < 1.000)\n≤ 70 mg/L (1.000 ≤ Q < 2.000)\n≤ 60 mg/L (2.000 ≤ Q < 10.000)\n≤ 40 mg/L (Q ≥ 10.000)",
          N_NH4: "≤ 20 mg/L ou remoção 75%",
          Ptotal: "Conforme faixa de vazão do efluente (m³/d)\n≤ 4 mg/L (Q < 100)\n≤ 3 mg/L (100 ≤ Q < 500)\n≤ 3 mg/L (500 ≤ Q < 1.000)\n≤ 2 mg/L (1.000 ≤ Q < 3.000)\n≤ 2 mg/L (3.000 ≤ Q < 7.000)\n≤ 2 mg/L (7.000 ≤ Q < 10.000)\n≤ 1 mg/L (10.000 ≤ Q) ou remoção 75%",
          Coliformes: "Conforme faixa de vazão do efluente (m³/d)\n≤ 10⁵/100 mL (Q < 100)\n≤  10⁴/100 mL (100 ≤ Q < 500)\n≤  10⁴/100 mL (500 ≤ Q < 1.000)\n≤  10⁴/100 mL (1.000 ≤ Q < 3.000)\n≤  10⁴/100 mL (3.000 ≤ Q < 7.000)\n≤  10⁴/100 mL (7.000 ≤ Q < 10.000)\n≤ 10³/100 mL (10.000 ≤ Q)"
        }
      },
      infiltracao: {
        norma: "PORTARIA FEPAM nº 555/2025",
        link: "https://ww3.fepam.rs.gov.br/legislacao/arq/Materia1333291.pdf",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Dispõe sobre os critérios para disposição final de efluentes líquidos sanitários e efluentes líquidos industriais em solo no Estado do Rio Grande do Sul, no âmbito da FEPAM.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "Solo:\nBacias e valas de infiltração: CTT ≤ 10³ NMP/100 mL\nLotes de infiltração: CTT ≤ 10⁴ NMP/100 mL",
          N_total: "Solo:\nBacias e valas de infiltração: ≤ 25 mg/L\nLotes de infiltração: conforme balanço de N do projeto",
          Nitrito: "-",
          Nitrato: "-",
          pH: "Solo: 6 a 9",
          Oleos_graxas: "Solo:\nMinerais: ≤ 10 mg/L\nVegetais e animais: ≤ 30 mg/L",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução CONSEMA nº 419, de 13 de fevereiro de 2020\nReúso (urbanos, industriais, agrícolas e florestais)",
        link: "https://www.sema.rs.gov.br/upload/arquivos/202006/24135755-419-2020-estabelece-criterios-e-procedimentos-para-a-utilizacao-de-agua-de-reruso.pdf",
        modalidade: "Reúso (urbanos, industriais, agrícolas e florestais)",
        descricao: "Estabelece critérios e procedimentos para a utilização de água de reúso para fins urbanos, industriais, agrícolas e florestais no Estado do Rio Grande do Sul.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "Conforme a modalidade:\nUrbano: ≤ 200 UFC/100 mL (Classe A)\n≤ 1.000 NMP/100 mL (Classe B)\nAgrícola/florestal: ≤ 10⁴ NMP/100 mL",
          Helmintos: "Conforme a modalidade:\nUrbano:\n< 1 ovo/L (Classe A)\nNão se aplica (Classe B)\nAgrícola/florestal: ≤ 1 ovo/L",
          Cloro_Residual: "< 1 mg/L - Irrigação paisagística",
          SST: "-",
          Condutividade: "Conforme a modalidade:\nUrbano: < 3 dSm⁻¹\nAgrícola/florestal: Conforme a RAS\nMínima 0,2 dSm⁻¹ (RAS 0–3)\nMínima 1,2 dSm⁻¹ (RAS 3–6)\nMínima 1,9 dSm⁻¹ (RAS 6–12)\nMáxima: 2,9 dSm⁻¹ (todas as faixas)"
        }
      }
    },

  SC: {
      uf: "SC",
      nome: "Santa Catarina",
      regiao: "Sul",
      capital: "Florianópolis",
      sinisa: {
        ies0001: 34.2,
        ies2004: 73.6
      },
      lancamento: {
        norma: "RESOLUÇÃO CONSEMA n° 299, de 02 de dezembro de 2025.\nRESOLUÇÃO CONSEMA n° 182, de 06 de agosto de 2021.",
        link: "https://www.sema.rs.gov.br/upload/arquivos/201707/19110149-355-2017-criterios-e-padroes-de-emissao-de-efluentes-liquidos.pdf\n\nhttps://www.google.com/url?q=https://www.semae.sc.gov.br/download/resolucao-consema-n-182/%23&sa=D&source=editors&ust=1796354612304065&usg=AOvVaw1GZ_Vwr8MOcztaxEd0dT8V",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre os padrões e parâmetros de controle para o lançamento de efluentes industriais e similares, assim como efluentes sanitários provenientes de sistemas não regulados por Agências Reguladoras de Saneamento Básico, direta ou indiretamente, em corpos de água interiores, lagunas, estuários e mar, e dá outras providências.\nEstabelece as diretrizes para os padrões de lançamento de esgotos domésticos de sistemas de tratamento públicos e privados.",
        parametros: {
          SST: "-\n≤ 150 mg/L em média anual para lagoas de estabilização",
          Ssed: "≤ 1 mL/L\nVirtualmente ausentes em lagos e lagoas",
          DQO: "-\n\"Conforme categoria vazão de projeto, L/s, média anual:\n≤ 210 mg/L (1,5 < Q ≤ 5)\n≤ 200 mg/L (5 < Q ≤ 50)\n≤ 150 mg/L (Q > 50)\"",
          DBO: "≤ 60 mg/L ou redução ≥ 80%\n\"Conforme categoria vazão de projeto, L/s, média anual:\n≤ 75 mg/L (1,5 < Q ≤ 5)\n≤ 70 mg/L (5 < Q ≤ 50)\n≤ 50 mg/L (Q > 50)\"",
          N_NH4: "-\n\"≤ 20 mg/L (Q > 50 L/s)\nDemais categorias: a confirmar\"",
          Ptotal: "≤ 4 mg/L ou remoção ≥ 75% em lagoas, lagunas e estuários",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONSEMA n° 182, de 06 de agosto de 2021.",
        link: "https://www.semae.sc.gov.br/download/resolucao-consema-n-182/#",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Estabelece as diretrizes para os padrões de lançamento de esgotos domésticos de sistemas de tratamento públicos e privados.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "Solo:\n≤ 20 mg/L (Q > 50 L/s)\nDemais categorias: a confirmar",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "Solo: 5 a 9",
          Oleos_graxas: "Solo:\nConforme a categoria:\n≤ 60 mg/L (1,5 < Q ≤ 5 L/s)\n≤ 55 mg/L (5 < Q ≤ 50 L/s)\n≤ 50 mg/L (Q > 50 L/s)",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  DF: {
      uf: "DF",
      nome: "Distrito Federal",
      regiao: "Centro-Oeste",
      capital: "Brasília",
      sinisa: {
        ies0001: 92.5,
        ies2004: 88.7
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  GO: {
      uf: "GO",
      nome: "Goiás",
      regiao: "Centro-Oeste",
      capital: "Goiânia",
      sinisa: {
        ies0001: 61.4,
        ies2004: 79.1
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  BA: {
      uf: "BA",
      nome: "Bahia",
      regiao: "Nordeste",
      capital: "Salvador",
      sinisa: {
        ies0001: 42.3,
        ies2004: 84.5
      },
      lancamento: {
        norma: "PORTARIA INEMA Nº 32.958 DE 26 DE MARÇO DE 2025",
        link: "https://dool.egba.ba.gov.br/ver-html/19745/#e:19745",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre critérios técnicos referentes à outorga de lançamento de efluentes, estabelece metas progressivas de melhoria da qualidade da água para fins de outorga para lançamento de efluentes e revoga a Portaria INEMA Nº 17.280 de 20 de novembro de 2018.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "≤ 60 mg/L\nou\n≤ 120 mg/L com remoção de pelo menos 70%",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "≤ 10⁶ NMP/100 mL até o nível secundário\n≤ 10⁵ NMP/100 mL no nível terciário"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução CONERH nº 75, de 29 de julho de 2010\nReúso (agrícola/florestal)",
        link: "",
        modalidade: "Reúso (agrícola/florestal)",
        descricao: "Estabelece procedimentos para disciplinar a prática de reúso direto não potável de água na modalidade agrícola e/ou florestal, com base na Resolução CNRH nº 54/2005.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "Sem restrição",
          Coliformes: "Conforme a categoria:\nCategoria A: ≤ 10³/100 mL\nCategoria B: ≤ 10⁴/100 mL\nou\n≤ 10⁵/100 mL com barreiras adicionais de proteção ao trabalhador",
          Helmintos: "≤ 1 ovo/L",
          Cloro_Residual: "-",
          SST: "Sem restrição",
          Condutividade: "Conforme a RAS:\nMínima 0,2 dSm⁻¹ (RAS 0–3)\nMínima 0,3 dSm⁻¹ (RAS 3–6)\nMínima 0,5 dSm⁻¹ (RAS 6–12)\nMínima 1,3 dSm⁻¹ (RAS 12–20)\nMínima 2,9 dSm⁻¹ (RAS 20–40)\nMáxima: 3,0 dSm⁻¹ (todas as faixas)"
        }
      }
    },

  CE: {
      uf: "CE",
      nome: "Ceará",
      regiao: "Nordeste",
      capital: "Fortaleza",
      sinisa: {
        ies0001: 47.6,
        ies2004: 75.4
      },
      lancamento: {
        norma: "RESOLUÇÃO COEMA Nº02, de 02 de fevereiro de 2017.",
        link: "https://www.ce.gov.br/semace/wp-content/uploads/sites/73/2019/09/COEMA-02-2017.pdf",
        modalidade: "Águas superficiais",
        descricao: "DISPÕE SOBRE PADRÕES E CONDIÇÕES PARA LANÇAMENTO DE EFLUENTES LÍQUIDOS GERADOS POR FONTES POLUIDORAS, REVOGA AS PORTARIAS SEMACE Nº154, DE 22 DE JULHO DE 2002 E Nº111, DE 05 DE ABRIL DE 2011, E ALTERA A PORTARIA SEMACE Nº151, DE 25 DE NOVEMBRO DE 2002",
        parametros: {
          SST: "≤ 100 mg/L\n≤ 150 mg/L em lagoas de estabilização",
          Ssed: "≤ 1 mL/L",
          DQO: "-",
          DBO: "≤ 120 mg/L",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "≤ 5.000  NMP/100 mL"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO COEMA Nº02, de 02 de fevereiro de 2017.",
        link: "https://www.ce.gov.br/semace/wp-content/uploads/sites/73/2019/09/COEMA-02-2017.pdf",
        modalidade: "Solo",
        descricao: "DISPÕE SOBRE PADRÕES E CONDIÇÕES PARA LANÇAMENTO DE EFLUENTES LÍQUIDOS GERADOS POR FONTES POLUIDORAS, REVOGA AS PORTARIAS SEMACE Nº154, DE 22 DE JULHO DE 2002 E Nº111, DE 05 DE ABRIL DE 2011, E ALTERA A PORTARIA SEMACE Nº151, DE 25 DE NOVEMBRO DE 2002",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "Solo: CTT ≤ 5.000 NMP/100 mL",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "Solo: 5 a 9",
          Oleos_graxas: "Solo: ≤ 100 mg/L (substâncias solúveis em hexano)",
          Condutividade: "Solo: ≤ 1.000 µS/cm",
          RAS: "Solo: ≤ 10",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução COEMA nº 02, de 02 de fevereiro de 2017\nReúso",
        link: "",
        modalidade: "Reúso",
        descricao: "Dispõe sobre padrões e condições para lançamento de efluentes líquidos gerados por fontes poluidoras, revoga as Portarias SEMACE nº 154, de 22 de julho de 2002, e nº 111, de 05 de abril de 2011, e altera a Portaria SEMACE nº 151, de 25 de novembro de 2002.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "Conforme a modalidade:\nUrbano: ≤ 5.000/100 mL - Irrigação paisagística: ≤ 1.000/100 mL\nAgrícola/florestal: não detectável (culturas consumidas cruas) ou ≤ 1.000/100 mL\nAmbiental: ≤ 10.000/100 mL\nAquicultura: ≤ 1.000/100 mL",
          Helmintos: "Conforme a modalidade:\nUrbano, ambiental e agrícola/florestal: ≤ 1 ovo/L\nCulturas consumidas cruas e aquicultura: não detectável",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "Todas as modalidades: ≤ 3.000 µS/cm"
        }
      }
    },

  PE: {
      uf: "PE",
      nome: "Pernambuco",
      regiao: "Nordeste",
      capital: "Recife",
      sinisa: {
        ies0001: 33.5,
        ies2004: 72
      },
      lancamento: {
        norma: "NT CPRH nº 2.002\nNT CPRH nº 2.007",
        link: "http://www.cprh.pe.gov.br/downloads/normas-cprh-2002.pdf\n\nhttp://www.cprh.pe.gov.br/downloads/normas-cprh-2007.pdf",
        modalidade: "Águas superficiais",
        descricao: "Avaliação de parâmetros para descarga de efluentes líquidos industriais e domésticos.\nEstabelecer o NMP máximo de coliformes fecais (CF) permitidos para lançamento de efluentes domésticos ou industriais nos corpos de água receptores.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "60 a 360 mg/L conforme a carga orgânica",
          DBO: "Remoção mínima conforme carga orgânica bruta (kg DBO/d):\n≥ 40% (C ≤ 2)\n≥ 70% (2 < C ≤ 6)\n≥ 80% (6 < C ≤ 50)\n≥ 90% (C > 50)",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "Conforme a classe do corpo receptor:\nAusente (classe especial)\n≤ 10⁴ NMP/100 mL (classe 1)\n≤ 10⁵ NMP/100 mL (classe 2)\n≤ 10⁶ NMP/100 mL (classe 3)"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  ES: {
      uf: "ES",
      nome: "Espírito Santo",
      regiao: "Sudeste",
      capital: "Vitória",
      sinisa: {
        ies0001: 56.1,
        ies2004: 71.4
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  MS: {
      uf: "MS",
      nome: "Mato Grosso do Sul",
      regiao: "Centro-Oeste",
      capital: "Campo Grande",
      sinisa: {
        ies0001: 61.2,
        ies2004: 76.5
      },
      lancamento: {
        norma: "DELIBERAÇÃO CECA/MS nº 36, de 27 de junho de 2012",
        link: "https://www.imasul.ms.gov.br/wp-content/uploads/2015/06/Delibera%C3%A7%C3%A3o_CECA_MS_N%C2%BA36_DE_27_de_junho_de_2012__Enquadramento..pdf",
        modalidade: "Águas superficiais",
        descricao: "Dispõe sobre a classificação dos corpos de água superficiais e estabelece diretrizes ambientais para o seu enquadramento, bem como, estabelece as diretrizes, condições e padrões de lançamento de efluentes no âmbito do Estado do Mato Grosso do Sul, e dá outras providências.",
        parametros: {
          SST: "-",
          Ssed: "≤ 1 mL/L",
          DQO: "-",
          DBO: "≤ 120 mg/L ou remoção ≥ 80%",
          N_NH4: "-",
          Ptotal: "O órgão ambiental poderá definir padrões específicos",
          Coliformes: "≤ 10⁴ NMP/100 mL - leito seco de cursos intermitentes"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Resolução CERH/MS N° 72, de 15 de agosto de 2022\nReúso (não potável proveniente de ETE)",
        link: "https://www.imasul.ms.gov.br/wp-content/uploads/2022/08/Resolucao-CERH-72-Reuso..pdf",
        modalidade: "Reúso (não potável proveniente de ETE)",
        descricao: "Estabelece diretrizes, modalidades e procedimentos para o reúso direto de água não potável, proveniente de Estações de Tratamento de Esgotos Sanitários (ETE) de sistemas públicos e privados e dá outras providências.",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "Conforme a modalidade:\nAgrossilvipastoril amplo: ≤ 10⁴ NMP/100 mL\nAgrossilvipastoril limitado: ≤ 10⁶ NMP/100 mL\nUrbano amplo: ≤ 10³ NMP/100 mL\nUrbano limitado: ≤ 10⁴ NMP/100 mL - Desobstrução de galerias e redes: ≤ 10⁷ NMP/100 mL\nAmbiental: ≤ 10⁶ NMP/100 mL",
          Helmintos: "≤ 1 ovo/L",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "Agrossilvipastoril: ≥ 500 µS/cm"
        }
      }
    },

  MT: {
      uf: "MT",
      nome: "Mato Grosso",
      regiao: "Centro-Oeste",
      capital: "Cuiabá",
      sinisa: {
        ies0001: 42.8,
        ies2004: 74.2
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  AM: {
      uf: "AM",
      nome: "Amazonas",
      regiao: "Norte",
      capital: "Manaus",
      sinisa: {
        ies0001: 24.5,
        ies2004: 78
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  PA: {
      uf: "PA",
      nome: "Pará",
      regiao: "Norte",
      capital: "Belém",
      sinisa: {
        ies0001: 10.2,
        ies2004: 58.3
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  MA: {
      uf: "MA",
      nome: "Maranhão",
      regiao: "Nordeste",
      capital: "São Luís",
      sinisa: {
        ies0001: 18.9,
        ies2004: 62.1
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  PB: {
      uf: "PB",
      nome: "Paraíba",
      regiao: "Nordeste",
      capital: "João Pessoa",
      sinisa: {
        ies0001: 40.5,
        ies2004: 71.8
      },
      lancamento: {
        norma: "DELIBERAÇÃO N.º 006, de 24 de Fevereiro de 1988.",
        link: "https://sudema.pb.gov.br/institucional/copam-1/deliberacoes/anteriores/deeefe-1.pdf",
        modalidade: "Águas superficiais",
        descricao: "DELIBERA:\nArt. 1º. Fica Aprovado a NT 301 – Critérios e padrões para lançamento de efluentes líquidos e a JN – 302.",
        parametros: {
          SST: "-",
          Ssed: "≤ 1 mL/L",
          DQO: "-",
          DBO: "≤ 60 mg/L ou remoção ≥ 80%",
          N_NH4: "-",
          Ptotal: "≤ 1,0 mg/L em trechos afluentes a lagos, lagoas e reservatórios",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  RN: {
      uf: "RN",
      nome: "Rio Grande do Norte",
      regiao: "Nordeste",
      capital: "Natal",
      sinisa: {
        ies0001: 28.4,
        ies2004: 69.5
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso (não potável)",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  AL: {
      uf: "AL",
      nome: "Alagoas",
      regiao: "Nordeste",
      capital: "Maceió",
      sinisa: {
        ies0001: 25.1,
        ies2004: 65.8
      },
      lancamento: {
        norma: "Instrução Normativa SEMARH Nº 1 DE 30/05/2018",
        link: "https://www.legisweb.com.br/legislacao/?id=360760",
        modalidade: "Águas superficiais",
        descricao: "Estabelece critérios e padrões de lançamento para análise técnica de outorga na modalidade lançamento de efluentes no Estado de Alagoas.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "≤ 120 mg/L ou remoção ≥ 75%",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "≤ 1.000 NMP/100 mL"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  PI: {
      uf: "PI",
      nome: "Piauí",
      regiao: "Nordeste",
      capital: "Teresina",
      sinisa: {
        ies0001: 19.4,
        ies2004: 67.2
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONJUNTA CERH/CONSEMA nº 001, de 17 de maio de 2024",
        link: "https://www.semarh.pi.gov.br/api/files/media/uploads/2025/03/31/9443c8f0-8d13-4c2a-ab8a-e40eeafaf4ec.pdf",
        modalidade: "Solo",
        descricao: "Dispõe sobre padrões e condições para lançamento de efluentes tratados em solo ou área verde, oriundos de Estações de Tratamento de Esgotos.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "≤ 20 mg/L",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "5 a 9",
          Oleos_graxas: "≤ 100 mg/L",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  SE: {
      uf: "SE",
      nome: "Sergipe",
      regiao: "Nordeste",
      capital: "Aracaju",
      sinisa: {
        ies0001: 35.6,
        ies2004: 68.9
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  RO: {
      uf: "RO",
      nome: "Rondônia",
      regiao: "Norte",
      capital: "Porto Velho",
      sinisa: {
        ies0001: 9.1,
        ies2004: 54.2
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  AC: {
      uf: "AC",
      nome: "Acre",
      regiao: "Norte",
      capital: "Rio Branco",
      sinisa: {
        ies0001: 14.6,
        ies2004: 56.4
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008RESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "katryne.dutra",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  TO: {
      uf: "TO",
      nome: "Tocantins",
      regiao: "Norte",
      capital: "Palmas",
      sinisa: {
        ies0001: 31.8,
        ies2004: 76.2
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  AP: {
      uf: "AP",
      nome: "Amapá",
      regiao: "Norte",
      capital: "Macapá",
      sinisa: {
        ies0001: 11,
        ies2004: 51.5
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    },

  RR: {
      uf: "RR",
      nome: "Roraima",
      regiao: "Norte",
      capital: "Boa Vista",
      sinisa: {
        ies0001: 58.2,
        ies2004: 82.3
      },
      lancamento: {
        norma: "RESOLUÇÃO CONAMA nº 430, de 13 de maio de 2011",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=627",
        modalidade: "Águas superficiais",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-"
        }
      },
      infiltracao: {
        norma: "RESOLUÇÃO CONAMA nº 396, de 3 de abril de 2008\nRESOLUÇÃO CONAMA nº 420, de 28 de dezembro de 2009",
        link: "https://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=545\n\nhttps://conama.mma.gov.br/?option=com_sisconama&task=arquivo.download&id=601",
        modalidade: "Solo e águas subterrâneas",
        descricao: "Segue padrões federais.",
        parametros: {
          SST: "-",
          Ssed: "-",
          DQO: "-",
          DBO: "-",
          N_NH4: "-",
          Ptotal: "-",
          Coliformes: "-",
          N_total: "-",
          Nitrito: "-",
          Nitrato: "-",
          pH: "-",
          Oleos_graxas: "-",
          Condutividade: "-",
          RAS: "-",
          SDT: "-",
          Cloreto: "-"
        }
      },
      reuso: {
        norma: "Não há normativo vigente que dispõe de padrões e condições de reúso de efluentes",
        link: "",
        modalidade: "Reúso",
        descricao: "-",
        parametros: {
          Turbidez: "-",
          DQO: "-",
          DBO: "-",
          Coliformes: "-",
          Helmintos: "-",
          Cloro_Residual: "-",
          SST: "-",
          Condutividade: "-"
        }
      }
    }
};
