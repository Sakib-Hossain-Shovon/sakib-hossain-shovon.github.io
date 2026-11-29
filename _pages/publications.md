---
layout: page
permalink: /publications/
title: Publications
description: Selected research publications by Md Sakib Hossain Shovon.
nav: true
nav_order: 2
publication_cards: true
---

<!-- _pages/publications.md -->

<div class="research-home publications-page">
  <section class="home-publications" aria-label="Selected publications">
    <div class="publications">
      {% bibliography --group_by none --query @*[selected=true]* %}
    </div>

    <div class="publication-more-row">
      <a
        class="publication-action publication-more"
        href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}"
        target="_blank"
        rel="noopener noreferrer"
      >
        More <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>

  </section>
</div>
