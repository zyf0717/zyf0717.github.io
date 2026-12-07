---
layout: post
title: "Not all WBGTs are equal: Global inconsistencies among Liljegren implementations and their impact on heat-safety thresholds"
date: 2026-12-07 19:00:00 +0800
categories: jekyll update
tags: [wbgt, heat-stress, liljegren, heatstressbench, era5, reproducibility, preprint]
description: "A global comparison of six Liljegren WBGT implementations reveals substantial differences in estimated heat stress and threshold-based classifications."
---

**Yifei Zheng\*, Bing Yang Tan\*, and Jason K. W. Lee**  
<sub>&#42; These authors contributed equally to this work.</sub><br />  
Heat Resilience and Performance Centre (HRPC)  
Human Potential Translational Research Programme (HPTRP)  
Yong Loo Lin School of Medicine  
National University of Singapore (NUS)
{: style="text-align: center;"}

This manuscript was submitted for publication on 10 November 2026 and posted on EarthArXiv on 7 December 2026. It has not been peer reviewed.

[View the preprint on EarthArXiv](https://eartharxiv.org/repository/view/16547/) · DOI [10.31223/X50V5X](https://doi.org/10.31223/X50V5X)

## Abstract

Many heat-health advisories are based on wet-bulb globe temperature (WBGT) thresholds, but direct measurements of WBGT are spatially limited. As such, WBGT is often approximated from standard meteorological parameters by Liljegren’s method. We found that six nominally equivalent implementations of Liljegren’s method produced substantially different estimates of WBGT. For instance, estimates of the 95th percentile of hourly WBGT in 2025 varied by more than 3°C in 30% of global land area encompassing 25% of global population. These differences are practically important for heat stress assessments, with 49% of the global population living in locations where ISO 7243 WBGT classifications disagreed more than 20% of the time, and populous equatorial regions were most severely affected. We further evaluated the implications of these differences using the national heat-stress guidelines of Thailand and Japan, finding substantial disagreement in both countries. These results highlight the need to ensure that seemingly benign implementation choices do not quietly undermine the reliability of operational heat-stress alerts.

## Selected figures

![Global variation in 95th-percentile WBGT and its components across six Liljegren implementations](/assets/images/heatstressbench/figure-1.png)

*Figure 1. Cross-implementation ranges in estimated 95th-percentile WBGT and its component temperatures in 2025.*

![Global ISO 7243 classification disagreement and population distribution in affected grid cells](/assets/images/heatstressbench/figure-3.png)

*Figure 3. Frequency of ISO 7243-based classification non-consensus and population distribution in affected grid cells. These results quantify disagreement between implementations; they do not establish which implementation is most accurate against measured WBGT.*

## Code and reproducibility

- [HeatStressBench](https://github.com/zyf0717/HeatStressBench) — data processing and WBGT computation.
- [liljegren-wbgt-analysis](https://github.com/zyf0717/liljegren-wbgt-analysis) — statistical analysis and visualisation.
