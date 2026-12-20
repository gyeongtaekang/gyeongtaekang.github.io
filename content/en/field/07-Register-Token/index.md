---
title: Reducing Hallucination by Mitigating Attention Sinks with Register Tokens
date: 2026-05-20
tags: ['Research', 'Hallucination', 'Language Models', 'Attention', 'Register Tokens', 'NLP']
featured: true
---
<div class="justify-text">
A POSTECH natural language processing course project, done in a team of three, testing whether register tokens can relieve the "attention sink" in language models, where attention piles onto a single meaningless token, and whether that reduces hallucination.

<!--more-->
<br>

**Problem**  
Transformer language models give disproportionate attention to a few tokens that carry no meaning, such as the beginning-of-sequence token. This interferes with information flow and is considered one cause of hallucination.

**Idea**  
In vision transformers, adding learnable register tokens has relieved a similar problem. We checked whether the same approach works for language model inference.

**Method**  
- The weights of Llama-3.1-8B were frozen, and only the embeddings of four register tokens placed at the start of the sequence were trained.
- Attention distributions before and after training were compared layer by layer.
- Accuracy changes were measured on MMLU questions the model was uncertain about.

**Results**  
The register tokens absorbed attention in place of the beginning-of-sequence token in every layer, and accuracy on uncertain questions rose slightly. The gain was small, so a larger evaluation is needed before claiming an effect.
</div>
