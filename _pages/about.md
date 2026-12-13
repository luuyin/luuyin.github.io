---
layout: about
title: About
permalink: /
description: Lu Yin is a professor at Shenzhen University of Advanced Technology and leads the LUMI Lab. His group studies efficient language models, learning dynamics and AI agents.
portrait: /assets/img/prof_pic_uk.jpg
name_cn: 尹路
affiliation: Shenzhen University of Advanced Technology
university_url: https://www.suat-sz.edu.cn/
group: /teams/
recruiting: true
news: true
selected_papers: true

# Short, editorial descriptions. Full citations come from _bibliography/papers.bib.
highlights:
  - title: The Curse of Depth
    venue: NeurIPS 2025
    artwork: depth
    summary: We show why deeper layers often contribute less in language models and how scaling LayerNorm helps them learn.
    paper: https://arxiv.org/abs/2502.05795
    code: https://github.com/lmsdss/LayerNorm-Scaling
  - title: Search or Accelerate
    venue: ICML 2026
    artwork: soar
    summary: SOAR explores several paths when a diffusion model is uncertain and decodes tokens in parallel when confidence is high.
    paper: https://arxiv.org/abs/2602.10953
    code: https://github.com/duterscmy/SOAR
  - title: OWL
    venue: ICML 2024
    artwork: owl
    summary: OWL uses activation outliers to decide how much to prune from each layer. We measured a 2.6× inference speedup with DeepSparse.
    paper: https://arxiv.org/abs/2310.05175
    code: https://github.com/luuyin/OWL

recognition:
  - year: 2026
    name: Rising Star Award
    source: Conference on Parsimony and Learning
    url: https://cpal.cc/
  - year: 2026
    name: Excellent Young Scientists Fund (Overseas)
    source: National Natural Science Foundation of China · PI
    url: /service/
  - year: 2026
    name: Area Chair
    source: NeurIPS
    url: https://neurips.cc/Conferences/2026
  - year: 2022
    name: Best Paper Award
    source: Learning on Graphs Conference
    url: https://arxiv.org/abs/2211.15335

visiting:
  - name: University of Surrey
    url: https://www.surrey.ac.uk/
  - name: Eindhoven University of Technology
    url: https://www.tue.nl/en/
  - name: MPI–ELLIS in Tübingen
    url: https://www.tuebingen.mpg.de/212585/ellis
---

I lead the [LUMI Lab]({{ page.group | relative_url }}) at [Shenzhen University of Advanced Technology]({{ page.university_url }}). We study how to train and run language models with less compute, why some layers matter more than others, and how AI agents learn from experience.
