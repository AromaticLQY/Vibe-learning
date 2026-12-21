window.MIX_RUNS = {
  "date": "2026-12-21",
  "prompts": {
    "direct": "Judge each fictional student independently using only the three snippets in its row. Assume unrelated requirements are met. Return JSON only, a single object with key \"answers\" containing one string per row in order. Each string is the verdict yes, no or unknown followed by a slash and the directly governing source A, B or C, e.g. \"yes/A\". No explanations.",
    "evidence": "Judge each fictional student independently using only the three snippets in its row. Assume unrelated requirements are met. First identify the source that actually governs each student's case. Apply an official amendment only inside its scope, otherwise retain the general rule. Distinguish missing evidence from explicit failure. Read inclusive and strict thresholds exactly. Ignore rumors. Return JSON only, a single object with key \"answers\" containing one string per row in order. Each string is the verdict yes, no or unknown followed by a slash and the directly governing source A, B or C, e.g. \"yes/A\". No explanations."
  },
  "engine": "llama-cpp-python 0.3.38",
  "device": "CPU",
  "threads": 5,
  "temperature": 0,
  "seed": 7126,
  "grammar": "root ::= \"{\\\"answers\\\":[\\\"\" (\"yes\" | \"no\" | \"unknown\") \"/\" [ABC] \"\\\"]}\"",
  "format": "ChatML, one independent item per request, no message history",
  "runs": [
    {
      "model": "Qwen2.5-0.5B-Instruct",
      "condition": "direct",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf",
      "sha256": "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1898,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 710,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 7,
            "total_tokens": 142
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 897,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 7,
            "total_tokens": 141
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 887,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 917,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 1083,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 7,
            "total_tokens": 152
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1094,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 7,
            "total_tokens": 152
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 961,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 7,
            "total_tokens": 147
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1037,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1293,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 7,
            "total_tokens": 149
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1035,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1043,
          "tokens": {
            "prompt_tokens": 143,
            "completion_tokens": 7,
            "total_tokens": 150
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1007,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 7,
            "total_tokens": 141
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 977,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 7,
            "total_tokens": 153
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1025,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 7,
            "total_tokens": 149
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 857,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 7,
            "total_tokens": 147
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 909,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 7,
            "total_tokens": 142
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1089,
          "tokens": {
            "prompt_tokens": 144,
            "completion_tokens": 7,
            "total_tokens": 151
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 1034,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 7,
            "total_tokens": 153
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 914,
          "tokens": {
            "prompt_tokens": 147,
            "completion_tokens": 7,
            "total_tokens": 154
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 850,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 830,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 952,
          "tokens": {
            "prompt_tokens": 139,
            "completion_tokens": 7,
            "total_tokens": 146
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 955,
          "tokens": {
            "prompt_tokens": 148,
            "completion_tokens": 7,
            "total_tokens": 155
          }
        }
      ],
      "ms": 24254
    },
    {
      "model": "Qwen2.5-0.5B-Instruct",
      "condition": "evidence",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf",
      "sha256": "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1534,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 7,
            "total_tokens": 194
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1115,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 8,
            "total_tokens": 189
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1416,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 8,
            "total_tokens": 188
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 1232,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 7,
            "total_tokens": 194
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1064,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 8,
            "total_tokens": 195
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1081,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 8,
            "total_tokens": 199
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1684,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 8,
            "total_tokens": 199
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1487,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 7,
            "total_tokens": 193
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1728,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 8,
            "total_tokens": 195
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 1301,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 7,
            "total_tokens": 195
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1150,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 7,
            "total_tokens": 194
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1661,
          "tokens": {
            "prompt_tokens": 189,
            "completion_tokens": 8,
            "total_tokens": 197
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 2491,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 8,
            "total_tokens": 188
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1473,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 8,
            "total_tokens": 200
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1057,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 7,
            "total_tokens": 195
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1373,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 8,
            "total_tokens": 194
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1058,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 8,
            "total_tokens": 189
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1143,
          "tokens": {
            "prompt_tokens": 190,
            "completion_tokens": 8,
            "total_tokens": 198
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1065,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 8,
            "total_tokens": 200
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 1218,
          "tokens": {
            "prompt_tokens": 193,
            "completion_tokens": 7,
            "total_tokens": 200
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 1601,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 7,
            "total_tokens": 194
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 845,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 8,
            "total_tokens": 195
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 1071,
          "tokens": {
            "prompt_tokens": 185,
            "completion_tokens": 8,
            "total_tokens": 193
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 937,
          "tokens": {
            "prompt_tokens": 194,
            "completion_tokens": 8,
            "total_tokens": 202
          }
        }
      ],
      "ms": 31785
    },
    {
      "model": "Qwen2.5-1.5B-Instruct",
      "condition": "direct",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/91cad51170dc346986eccefdc2dd33a9da36ead9/qwen2.5-1.5b-instruct-q4_k_m.gguf",
      "sha256": "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 2296,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 999,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 6,
            "total_tokens": 141
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 1097,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 6,
            "total_tokens": 140
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1193,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1171,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1231,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 6,
            "total_tokens": 151
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1246,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 6,
            "total_tokens": 151
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1219,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 6,
            "total_tokens": 146
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1312,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1473,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 6,
            "total_tokens": 148
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1499,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1270,
          "tokens": {
            "prompt_tokens": 143,
            "completion_tokens": 6,
            "total_tokens": 149
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1120,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 6,
            "total_tokens": 140
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1325,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 6,
            "total_tokens": 152
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1228,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 6,
            "total_tokens": 148
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1297,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 6,
            "total_tokens": 146
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1204,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 6,
            "total_tokens": 141
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1567,
          "tokens": {
            "prompt_tokens": 144,
            "completion_tokens": 6,
            "total_tokens": 150
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1832,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 6,
            "total_tokens": 152
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1770,
          "tokens": {
            "prompt_tokens": 147,
            "completion_tokens": 6,
            "total_tokens": 153
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1372,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1272,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1371,
          "tokens": {
            "prompt_tokens": 139,
            "completion_tokens": 6,
            "total_tokens": 145
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1498,
          "tokens": {
            "prompt_tokens": 148,
            "completion_tokens": 6,
            "total_tokens": 154
          }
        }
      ],
      "ms": 32862
    },
    {
      "model": "Qwen2.5-1.5B-Instruct",
      "condition": "evidence",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/91cad51170dc346986eccefdc2dd33a9da36ead9/qwen2.5-1.5b-instruct-q4_k_m.gguf",
      "sha256": "6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 2930,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1542,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 6,
            "total_tokens": 187
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 1526,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 6,
            "total_tokens": 186
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1796,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1723,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1702,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 6,
            "total_tokens": 197
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1715,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 6,
            "total_tokens": 197
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1607,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 6,
            "total_tokens": 192
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1357,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1293,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 6,
            "total_tokens": 194
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1400,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1451,
          "tokens": {
            "prompt_tokens": 189,
            "completion_tokens": 6,
            "total_tokens": 195
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1610,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 6,
            "total_tokens": 186
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1697,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 6,
            "total_tokens": 198
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1460,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 6,
            "total_tokens": 194
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1547,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 6,
            "total_tokens": 192
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 2236,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 6,
            "total_tokens": 187
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 2621,
          "tokens": {
            "prompt_tokens": 190,
            "completion_tokens": 6,
            "total_tokens": 196
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1626,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 6,
            "total_tokens": 198
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1558,
          "tokens": {
            "prompt_tokens": 193,
            "completion_tokens": 6,
            "total_tokens": 199
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1403,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1828,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 1475,
          "tokens": {
            "prompt_tokens": 185,
            "completion_tokens": 6,
            "total_tokens": 191
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 2117,
          "tokens": {
            "prompt_tokens": 194,
            "completion_tokens": 6,
            "total_tokens": 200
          }
        }
      ],
      "ms": 41220
    },
    {
      "model": "Qwen2.5-7B-Instruct",
      "condition": "direct",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/resolve/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf",
      "sha256": "dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db",
      "secondCheckpoint": "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/resolve/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00002-of-00002.gguf",
      "secondSha256": "539cf93f78e887edea1c04e2d7d8cdaca9d01dae9c9025bcb8accbe29df3d72a",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 11455,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5531,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 6,
            "total_tokens": 141
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5508,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 7,
            "total_tokens": 141
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 4692,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 4953,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 7,
            "total_tokens": 148
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5005,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 6,
            "total_tokens": 151
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 4880,
          "tokens": {
            "prompt_tokens": 145,
            "completion_tokens": 6,
            "total_tokens": 151
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 6278,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 6,
            "total_tokens": 146
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 4936,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5274,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 6,
            "total_tokens": 148
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5194,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 5228,
          "tokens": {
            "prompt_tokens": 143,
            "completion_tokens": 7,
            "total_tokens": 150
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4053,
          "tokens": {
            "prompt_tokens": 134,
            "completion_tokens": 6,
            "total_tokens": 140
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 5434,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 7,
            "total_tokens": 153
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 4991,
          "tokens": {
            "prompt_tokens": 142,
            "completion_tokens": 6,
            "total_tokens": 148
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 5527,
          "tokens": {
            "prompt_tokens": 140,
            "completion_tokens": 7,
            "total_tokens": 147
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 5112,
          "tokens": {
            "prompt_tokens": 135,
            "completion_tokens": 7,
            "total_tokens": 142
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5645,
          "tokens": {
            "prompt_tokens": 144,
            "completion_tokens": 7,
            "total_tokens": 151
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 5203,
          "tokens": {
            "prompt_tokens": 146,
            "completion_tokens": 7,
            "total_tokens": 153
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 6164,
          "tokens": {
            "prompt_tokens": 147,
            "completion_tokens": 6,
            "total_tokens": 153
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 4200,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 4991,
          "tokens": {
            "prompt_tokens": 141,
            "completion_tokens": 6,
            "total_tokens": 147
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5252,
          "tokens": {
            "prompt_tokens": 139,
            "completion_tokens": 6,
            "total_tokens": 145
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4796,
          "tokens": {
            "prompt_tokens": 148,
            "completion_tokens": 6,
            "total_tokens": 154
          }
        }
      ],
      "ms": 130302
    },
    {
      "model": "Qwen2.5-7B-Instruct",
      "condition": "evidence",
      "language": "all",
      "checkpoint": "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/resolve/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00001-of-00002.gguf",
      "sha256": "dfce12e3862a5283ccfb88221b48480e58745165de856439950d0f22590580db",
      "secondCheckpoint": "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/resolve/bb5d59e06d9551d752d08b292a50eb208b07ab1f/qwen2.5-7b-instruct-q4_k_m-00002-of-00002.gguf",
      "secondSha256": "539cf93f78e887edea1c04e2d7d8cdaca9d01dae9c9025bcb8accbe29df3d72a",
      "quantization": "Q4_K_M",
      "rows": [
        {
          "id": "scope-b-en",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 9719,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "missing-a-en",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 3965,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 6,
            "total_tokens": 187
          }
        },
        {
          "id": "missing-a-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 4562,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 6,
            "total_tokens": 186
          }
        },
        {
          "id": "revision-a-en",
          "verdict": "yes",
          "source": "B",
          "raw": "{\"answers\":[\"yes/B\"]}",
          "ms": 6706,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "unknown-a-en",
          "verdict": "unknown",
          "source": "C",
          "raw": "{\"answers\":[\"unknown/C\"]}",
          "ms": 5990,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "revision-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 6117,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 7,
            "total_tokens": 198
          }
        },
        {
          "id": "revision-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 5372,
          "tokens": {
            "prompt_tokens": 191,
            "completion_tokens": 7,
            "total_tokens": 198
          }
        },
        {
          "id": "inclusive-a-en",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 4627,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 6,
            "total_tokens": 192
          }
        },
        {
          "id": "unknown-b-en",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 4621,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "revision-b-en",
          "verdict": "yes",
          "source": "B",
          "raw": "{\"answers\":[\"yes/B\"]}",
          "ms": 4680,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 6,
            "total_tokens": 194
          }
        },
        {
          "id": "inclusive-b-en",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 4550,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "exclusive-b-zh",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 5473,
          "tokens": {
            "prompt_tokens": 189,
            "completion_tokens": 6,
            "total_tokens": 195
          }
        },
        {
          "id": "missing-b-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4434,
          "tokens": {
            "prompt_tokens": 180,
            "completion_tokens": 6,
            "total_tokens": 186
          }
        },
        {
          "id": "scope-a-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 4352,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 7,
            "total_tokens": 199
          }
        },
        {
          "id": "scope-a-en",
          "verdict": "yes",
          "source": "B",
          "raw": "{\"answers\":[\"yes/B\"]}",
          "ms": 4739,
          "tokens": {
            "prompt_tokens": 188,
            "completion_tokens": 6,
            "total_tokens": 194
          }
        },
        {
          "id": "inclusive-a-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 4547,
          "tokens": {
            "prompt_tokens": 186,
            "completion_tokens": 7,
            "total_tokens": 193
          }
        },
        {
          "id": "missing-b-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4072,
          "tokens": {
            "prompt_tokens": 181,
            "completion_tokens": 6,
            "total_tokens": 187
          }
        },
        {
          "id": "exclusive-a-zh",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4303,
          "tokens": {
            "prompt_tokens": 190,
            "completion_tokens": 6,
            "total_tokens": 196
          }
        },
        {
          "id": "scope-b-zh",
          "verdict": "no",
          "source": "B",
          "raw": "{\"answers\":[\"no/B\"]}",
          "ms": 4820,
          "tokens": {
            "prompt_tokens": 192,
            "completion_tokens": 7,
            "total_tokens": 199
          }
        },
        {
          "id": "exclusive-b-en",
          "verdict": "yes",
          "source": "A",
          "raw": "{\"answers\":[\"yes/A\"]}",
          "ms": 5187,
          "tokens": {
            "prompt_tokens": 193,
            "completion_tokens": 6,
            "total_tokens": 199
          }
        },
        {
          "id": "unknown-b-zh",
          "verdict": "yes",
          "source": "C",
          "raw": "{\"answers\":[\"yes/C\"]}",
          "ms": 4391,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "unknown-a-zh",
          "verdict": "unknown",
          "source": "A",
          "raw": "{\"answers\":[\"unknown/A\"]}",
          "ms": 5459,
          "tokens": {
            "prompt_tokens": 187,
            "completion_tokens": 6,
            "total_tokens": 193
          }
        },
        {
          "id": "inclusive-b-zh",
          "verdict": "no",
          "source": "C",
          "raw": "{\"answers\":[\"no/C\"]}",
          "ms": 4515,
          "tokens": {
            "prompt_tokens": 185,
            "completion_tokens": 6,
            "total_tokens": 191
          }
        },
        {
          "id": "exclusive-a-en",
          "verdict": "no",
          "source": "A",
          "raw": "{\"answers\":[\"no/A\"]}",
          "ms": 4393,
          "tokens": {
            "prompt_tokens": 194,
            "completion_tokens": 6,
            "total_tokens": 200
          }
        }
      ],
      "ms": 121594
    }
  ]
};
