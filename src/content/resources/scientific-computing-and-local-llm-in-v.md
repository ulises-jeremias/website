---
title: 'Scientific Computing & Local LLM Inference Without Python: VSL, VTL, and llama.v'
summary: 'A practical systems guide to compiling native linear algebra, strided tensor autograd, BLAS GEMM attention, and pure-V quantized local LLM inference with VSL, VTL, and llama.v.'
description: 'Build scientific computing pipelines and local LLM inference in V without Python using VSL v0.2.0-beta.9, VTL v0.2.0-beta.9, llama.v pure-V SIMD Q8-activation + GBNF grammar engine, and upstream V SIMD portability (vlang/v#36135).'
category: 'scientific-v'
ecosystems:
  - 'Vlang Science'
  - 'V'
tags:
  - 'vlang'
  - 'vsl'
  - 'vtl'
  - 'llama-v'
  - 'simd'
  - 'blas'
  - 'local-llm'
pubDate: 2026-12-29
lastVerified: '2026-12-29'
readingTimeMinutes: 12
difficulty: 'advanced'
order: 5
accent: '#36c9b8'
canonicalUtmCampaign: 'scientific-computing-and-local-llm-in-v'
sourceRepos:
  - label: 'vlang-science/vsl'
    url: 'https://github.com/vlang-science/vsl'
    ref: 'v0.2.0-beta.9'
  - label: 'vlang-science/vtl'
    url: 'https://github.com/vlang-science/vtl'
    ref: 'v0.2.0-beta.9'
  - label: 'vlang-science/llama.v'
    url: 'https://github.com/vlang-science/llama.v'
    ref: 'v0.2.0'
  - label: 'vlang/v PR #36135'
    url: 'https://github.com/vlang/v/pull/36135'
    ref: 'upstream SIMD portability'
relatedSlugs:
  - 'electron-tauri-vulpi-benchmarks'
  - 'production-mcp-and-context-engineering'
relatedProjectPaths:
  - '/v'
  - '/vulpi'
ogImage: '/social/resources.jpg'
ogImageAlt: 'Scientific Computing and Local LLM Inference Without Python blueprint'
lang: 'en'
draft: false
---

## Why compile numerical compute and inference directly in V

Python is unbeatable for exploratory research, but shipping numerical kernels or local inference inside a desktop app, CLI, or edge service quickly drags in hundreds of megabytes of virtualenvs, native wheels, and ABI mismatches.

The [Vlang Science](https://vlang-science.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=scientific-computing-and-local-llm-in-v) ecosystem takes a different path: compile linear algebra, strided tensors, autograd, and quantized GGUF inference into a single native binary with predictable memory layout and fast compilation.

The core stack covered in this blueprint (all verified as of `2026-12-29`):

- **[VSL (`v0.2.0-beta.9`)](https://vlang-science.github.io/vsl/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=scientific-computing-and-local-llm-in-v):** V Scientific Library providing pure-V BLIS-style AVX2+FMA `dgemm`, linear algebra, ODE solvers, FFT, statistics, and optional system CBLAS/OpenBLAS backends.
- **[VTL (`v0.2.0-beta.9`)](https://vlang-science.github.io/vtl/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=scientific-computing-and-local-llm-in-v):** V Tensor Library providing strided `Tensor[T]`, reverse-mode autograd, and BLAS GEMM-backed matrix multiplication and attention primitives.
- **[llama.v (`v0.2.0`)](https://vlang-science.github.io/llama.v/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=scientific-computing-and-local-llm-in-v):** Pure-V GGUF local LLM inference engine (created by `@james-yusuke` and co-maintained in `vlang-science`) featuring pure-V SIMD Q8-activation kernels and a native GBNF grammar-constrained decoding engine.
- **Upstream compiler foundation ([`vlang/v#36135`](https://github.com/vlang/v/pull/36135)):** Upstream V SIMD portability work so vectorized numerical code compiles reliably across architectures without brittle inline assembly hacks.

## Step 1: Install the V toolchain and Vlang Science modules

```bash
# 1. Verify your V compiler version
v version

# 2. Install VSL and VTL from the Vlang Science repos
v install https://github.com/vlang-science/vsl
v install https://github.com/vlang-science/vtl

# 3. Verify module resolution inside a fresh project directory
mkdir -p v-science-demo && cd v-science-demo
v init
```

## Step 2: Run BLAS GEMM & strided tensor operations in V

On verified Ryzen 9 5900X hardware benchmarks published in the Vlang Science suite, VSL's pure-V BLIS AVX2+FMA `dgemm` reaches `67.26 GFLOP/s`, while VTL's `f32` matrix multiplication reaches `135.32 GFLOP/s`.

Below is a minimal, self-contained VSL matrix multiplication example you can compile with native CPU tuning:

```v
module main

import vsl.blas

fn main() {
  // Multiply two 2x2 row-major matrices: C = alpha * A * B + beta * C
  m, n, k := 2, 2, 2
  a := [1.0, 2.0, 3.0, 4.0]
  b := [5.0, 6.0, 7.0, 8.0]
  mut c := [0.0, 0.0, 0.0, 0.0]

  blas.dgemm(.no_trans, .no_trans, m, n, k, 1.0, a, k, b, n, 0.0, mut c, n)
  println('C = ${c}')
}
```

Compile with production optimizations and native SIMD flags enabled:

```bash
# Compile a single optimized native binary using GCC or Clang backend
v -prod -cflags "-O3 -march=native" -o gemm_demo .
./gemm_demo
```

### Why BLAS GEMM matters for transformer attention

In transformer blocks, scaled dot-product attention (`softmax(Q * K^T / sqrt(d_k)) * V`) spends most of its wall-clock time in batched matrix multiplications. Routing `Q * K^T` and `P * V` through contiguous BLAS GEMM kernels (instead of naive triple nested loops) keeps L1/L2 cache utilization high and exposes AVX2/FMA or NEON throughput directly in VTL.

## Step 3: Run local quantized LLM inference with `llama.v`

`llama.v` runs GGUF models directly in V with pure-V SIMD Q8-activation dot products and a built-in GBNF grammar engine for structured JSON or tool-call output.

```bash
# 1. Clone and build llama.v with production optimizations
git clone https://github.com/vlang-science/llama.v.git
cd llama.v
v -prod -cflags "-O3 -march=native" -o llama_v .

# 2. Inspect available flags before loading a local GGUF model
./llama_v --help
```

### Structured output with GBNF grammars

When integrating a local model into a CLI or developer tool, free-form prose breaks downstream parsers. Constrain token sampling at decode time with a minimal GBNF grammar:

```ebnf
# classification.gbnf - constrain local LLM output to valid JSON
root   ::= "{" ws "\"category\":" ws string "," ws "\"confidence\":" ws number ws "}"
string ::= "\"" ("bug" | "feature" | "docs" | "chore") "\""
number ::= "0." [0-9] [0-9]
ws     ::= [ \t\n]*
```

Grammar-constrained decoding masks invalid vocabulary logits before sampling, guaranteeing syntactically valid output even on smaller 1B to 7B quantized local models.

## Step 4: Verify SIMD portability across targets

Cross-platform scientific libraries break quickly when x86_64 AVX2 intrinsics leak unconditionally into ARM64 or fallback C builds. Following the upstream SIMD portability direction in [`vlang/v#36135`](https://github.com/vlang/v/pull/36135):

1. Keep scalar reference kernels alongside every SIMD fast path so tests can assert numerical equivalence (`abs(simd - scalar) < eps`).
2. Gate architecture-specific flags (`-march=native`, `-mavx2`, `-mfma`) behind explicit build flags rather than hardcoding them in portable library code.
3. Run your test suite under both default and `-prod` builds in CI using `vlang/setup-v`.

```bash
# Run both debug and production test sweeps locally
v test .
v -prod test .
```

## Honest caveats and performance boundaries

- **Beta API stability:** Both VSL and VTL are at `v0.2.0-beta.9`. Pin exact git tags or commits in `v.mod` for reproducible builds.
- **CPU vs GPU workloads:** The verified VSL/VTL GEMM benchmarks (`67.26 GFLOP/s` `dgemm`, `135.32 GFLOP/s` `f32` matmul) are CPU measurements on a Ryzen 9 5900X. For large-batch neural network training or 70B+ parameter models, CUDA/ROCm GPU stacks still dominate throughput.
- **Hardware-dependent SIMD results:** `-march=native` builds binaries tuned to the host CPU's instruction set (for example AVX2+FMA) and will crash with `SIGILL` if copied to older CPUs lacking those instructions. For distributed binaries, target baseline x86-64-v2/v3 or runtime dispatch.
- **C compiler prerequisite:** V compiles via a C backend (`cc`, `gcc`, or `clang`), so your build host still needs a standard C compiler toolchain even though the resulting binary has zero Python runtime dependency.

## Related references

- Vlang Science portal: [vlang-science.github.io](https://vlang-science.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=scientific-computing-and-local-llm-in-v)
- VSL (`v0.2.0-beta.9`): [github.com/vlang-science/vsl](https://github.com/vlang-science/vsl)
- VTL (`v0.2.0-beta.9`): [github.com/vlang-science/vtl](https://github.com/vlang-science/vtl)
- llama.v (`v0.2.0`): [github.com/vlang-science/llama.v](https://github.com/vlang-science/llama.v)
- Upstream V SIMD portability PR: [vlang/v#36135](https://github.com/vlang/v/pull/36135)
- V & Vlang Science portfolio case study: [ulises-jeremias.dev/v](https://ulises-jeremias.dev/v)
