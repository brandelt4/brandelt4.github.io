---
layout: default
title: Research
---

<section class="content-block">
  <h1 class="page-heading">Research</h1>
  <div class="prose">
    <p>
      I am interested in building adaptive agents that can safely navigate complex environments to achieve desired outcomes.
      To this end, I am focused on the framework of <strong>Bayesian model-based reinforcement learning</strong>.
      I believe it provides the natural basis for building robust and adaptive artificial agents that can deal with
      stochastic and partially-observable environments.
    </p>

    <p>
      More specifically, my research has been dedicated to creating better world models (latent-variable generative modeling),
      latent action representations, vision-language-action models, and model-based agents with Bayesian planning objectives.
    </p>
  </div>
</section>

<section class="content-block">
  <h2 class="section-label">Publications ({{ site.data.publications | size }})</h2>
  <div class="pub-list">
    {% for pub in site.data.publications %}
      {% include publication-row.html %}
    {% endfor %}
  </div>
</section>
