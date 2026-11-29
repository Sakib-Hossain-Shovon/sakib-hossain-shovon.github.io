---
layout: default
title: Projects
permalink: /projects/
nav: true
nav_order: 3
---

<div class="research-home projects">
  <section class="home-section conducted-projects">
    <h1 class="section-heading">Research projects</h1>
    <p class="section-lead">Current and prior applied research initiatives.</p>
    <div class="row">
      {% assign featured_projects = site.projects | where: 'featured', true | sort: 'importance' %}
      {% for project in featured_projects %}
        <div class="col-md-6 mb-4">
          <article class="research-card compact-project-card">
            <a class="project-thumb" href="{{ project.url | relative_url }}">
              {%- include figure.liquid path=project.img class="mb-0" sizes="180px" alt=project.title -%}
            </a>
            <div class="research-card-body">
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <div class="project-links">
                <a href="{{ project.url | relative_url }}">Project <i class="fa-solid fa-arrow-right"></i></a>
              </div>
            </div>
          </article>
        </div>
      {% endfor %}
    </div>
  </section>
</div>
