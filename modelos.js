const FRAMES = [
  {
    "id": "membro",
    "name": "Membro",
    "category": "Oficiais",
    "file": "molduras/membro.png",
    "source": "https://i.ibb.co/MxtG856D/MEMBRO.png",
    "mask": {
      "x": 540,
      "y": 540,
      "r": 246
    },
    "sha256": "449fff1eb0696317d27e52499441b63f517a7da34b6181ad099e59e9b41ce1dc"
  },
  {
    "id": "fundadora1",
    "name": "Fundadora 1",
    "category": "Oficiais",
    "file": "molduras/fundadora.png",
    "source": "https://i.ibb.co/W4h35QBp/Post-Instagram-Dia-das-Crian-as-Imagina-o-Foto-2.png",
    "mask": {
      "x": 540,
      "y": 540,
      "r": 246
    },
    "sha256": "e4dbd5704a3d0fa830d94de62cd4ae0ccf17aebaeddc6965a20effa2cb658a35"
  },
  {
    "id": "lider",
    "name": "Líder",
    "category": "Oficiais",
    "file": "molduras/lider.png",
    "source": "https://i.ibb.co/JR9zMXvv/l-DER.png",
    "mask": {
      "x": 540,
      "y": 540,
      "r": 246
    },
    "sha256": "3cd9c71bb562b5e6679c51e75beda1c2e56aef2c8482c1373f4a5d8eabe47109"
  },
  {
    "id": "diretor",
    "name": "Diretor",
    "category": "Oficiais",
    "file": "molduras/diretor.jpg",
    "source": "https://grupoape.github.io/ape-editor/diretor.jpg",
    "mask": {
      "x": 540,
      "y": 540,
      "r": 246
    },
    "sha256": "0117f2b4fc2eab2d5c88818c1ec1c4e84833f974ce452207375fa82976c2f27a"
  },
  {
    "id": "marketing",
    "name": "Marketing",
    "category": "Oficiais",
    "file": "molduras/marketing.png",
    "source": "https://i.ibb.co/HDKkq5Zp/marketing.png",
    "mask": {
      "x": 540,
      "y": 540,
      "r": 246
    },
    "sha256": "aa0bc37606630207098c645895709d7e1910764395502db05ae1843b19e18776"
  },
  {
    "id": "anv_diretor",
    "name": "Aniversário Diretor",
    "category": "Aniversário",
    "file": "molduras/ANV_DIRETOR.png",
    "source": "https://grupoape.github.io/ape-editor/ANV_DIRETOR.png",
    "mask": {
      "x": 539,
      "y": 578,
      "r": 236
    },
    "sha256": "d54528f23a29ebc489d5d5e1c06dd70936f9a6c36a7b6996611abfb870ae3645"
  },
  {
    "id": "anv_fundadora",
    "name": "Aniversário Fundadora",
    "category": "Aniversário",
    "file": "molduras/ANV_FUNDADORA.png",
    "source": "https://grupoape.github.io/ape-editor/ANV_FUNDADORA.png",
    "mask": {
      "x": 540,
      "y": 590,
      "r": 248
    },
    "sha256": "0a7af8dcc1d132a94d08e90e63638ff36eb335b1eb3bb707c261e3a348748e41"
  },
  {
    "id": "anv_lider",
    "name": "Aniversário Líder",
    "category": "Aniversário",
    "file": "molduras/ANV_LIDER.png",
    "source": "https://grupoape.github.io/ape-editor/ANV_LIDER.png",
    "mask": {
      "x": 540,
      "y": 581,
      "r": 238
    },
    "sha256": "b510608c90e94b7a6f472b7e6d32931db6f1690ae350e6370a111329316c8f17"
  },
  {
    "id": "anv_marketing",
    "name": "Aniversário Marketing",
    "category": "Aniversário",
    "file": "molduras/ANV_MARKETING.png",
    "source": "https://grupoape.github.io/ape-editor/ANV_MARKETING.png",
    "mask": {
      "x": 537,
      "y": 574,
      "r": 233
    },
    "sha256": "0d5ddeaf0a287f354799022c2391aba0fc15c62ba31778dfa3fc4ba0de660b43"
  },
  {
    "id": "anv_membro",
    "name": "Aniversário Membro",
    "category": "Aniversário",
    "file": "molduras/ANV_MEMBRO.png",
    "source": "https://grupoape.github.io/ape-editor/ANV_MEMBRO.png",
    "mask": {
      "x": 540,
      "y": 580,
      "r": 241
    },
    "sha256": "28d508c0414bb3e4b63bae4c0bc6c65e2f71828e08b6dcd6c08a7c0924055e9d"
  },
  {
    "id": "natal_membro",
    "name": "Natal · Membro",
    "category": "Natal",
    "role": "Membro",
    "file": "molduras/natal_membro.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 529.23,
      "y": 515.02,
      "rx": 237.27,
      "ry": 237.7
    },
    "sha256": "dfef1e8c5be6c8a1d62328b451bc6edcda522f5dcdad99238dc04d1225cf8112"
  },
  {
    "id": "natal_fundadora",
    "name": "Natal · Fundadora",
    "category": "Natal",
    "role": "Fundadora",
    "file": "molduras/natal_fundadora.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 529.23,
      "y": 514.59,
      "rx": 237.27,
      "ry": 238.13
    },
    "sha256": "c720f64dce8a29d28e9b3f0a090bc587f353fa084a3c74601fc73defcdcdfaca"
  },
  {
    "id": "natal_lider",
    "name": "Natal · Líder",
    "category": "Natal",
    "role": "Líder",
    "file": "molduras/natal_lider.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 529.23,
      "y": 514.59,
      "rx": 237.27,
      "ry": 238.13
    },
    "sha256": "0b7bd3f6c7b3bc551fc85ef35cf6cefa7c8bc48bac75bedd616b9759b1acab5c"
  },
  {
    "id": "natal_diretor",
    "name": "Natal · Diretor",
    "category": "Natal",
    "role": "Diretor",
    "file": "molduras/natal_diretor.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 529.23,
      "y": 514.59,
      "rx": 237.27,
      "ry": 238.13
    },
    "sha256": "14afae6c080971ee026c8872fcc412ce6ff6078a71570210669af97f70d764a9"
  },
  {
    "id": "natal_marketing",
    "name": "Natal · Marketing",
    "category": "Natal",
    "role": "Marketing",
    "file": "molduras/natal_marketing.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 529.23,
      "y": 514.59,
      "rx": 237.27,
      "ry": 238.13
    },
    "sha256": "73e19922a8a4a1d96a884d62a46402c8c4ee13c3be9d3838bfe3706d8e175ddb"
  },
  {
    "id": "ano_novo_membro",
    "name": "Ano-Novo · Membro",
    "category": "Ano-Novo",
    "role": "Membro",
    "file": "molduras/ano_novo_membro.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 526.22,
      "y": 513.73,
      "rx": 245.45,
      "ry": 248.47
    },
    "sha256": "74b5f4f407ff55fb9bf8e24521fd66f182cc219f33907b648f947d50b30fac17"
  },
  {
    "id": "ano_novo_fundadora",
    "name": "Ano-Novo · Fundadora",
    "category": "Ano-Novo",
    "role": "Fundadora",
    "file": "molduras/ano_novo_fundadora.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 526.22,
      "y": 513.73,
      "rx": 245.45,
      "ry": 248.47
    },
    "sha256": "2aa17cf04b964375b0ded677247a75c44f7755bb0f1b7a845fb3df6e8423e4f5"
  },
  {
    "id": "ano_novo_lider",
    "name": "Ano-Novo · Líder",
    "category": "Ano-Novo",
    "role": "Líder",
    "file": "molduras/ano_novo_lider.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 526.22,
      "y": 513.73,
      "rx": 245.45,
      "ry": 248.47
    },
    "sha256": "d6cb8c2e468e207cbe32b316ca2facf87991f83da54eaf1bb32c7e8b75d16500"
  },
  {
    "id": "ano_novo_diretor",
    "name": "Ano-Novo · Diretor",
    "category": "Ano-Novo",
    "role": "Diretor",
    "file": "molduras/ano_novo_diretor.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 526.22,
      "y": 513.73,
      "rx": 245.45,
      "ry": 248.47
    },
    "sha256": "570d50cb1a7c98d73b2c53aeeb631b79f2d59a85098b9b7a7ae2e9676776e18a"
  },
  {
    "id": "ano_novo_marketing",
    "name": "Ano-Novo · Marketing",
    "category": "Ano-Novo",
    "role": "Marketing",
    "file": "molduras/ano_novo_marketing.png",
    "source": "Arte APE aprovada e variante de cargo",
    "mask": {
      "x": 526.22,
      "y": 513.73,
      "rx": 245.45,
      "ry": 248.47
    },
    "sha256": "3e742aa50c5dc62cb6f0565c2d3334c7548813fd024c7844892de7434be73b9d"
  }
];