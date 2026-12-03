---
title: Consumer Loan Performance
fullTitle: Analyzing Consumer Loan Performance (CLP) Using Data Science
tagline: Loan Performance Modeling
summary: Exploring 65,692 consumer loans and building models that flag risky borrowers and predict interest rates.
period: Aug – Dec 2025
year: 2025
issuer: Fakultas Ilmu Komputer, Universitas Indonesia
roles: [Data Analyst]
team: 4 people
categories: [Data / AI]
stack: [Python, pandas, scikit-learn, XGBoost, LightGBM, CatBoost, Kaggle]
highlight: Our loan-risk classifier reached the top Kaggle ranking among all competing teams, with a public F1-score of 0.481.
links:
  - label: Read part 1
    url: https://medium.com/@rzkihdyh_/analyzing-consumer-loan-performance-clp-using-data-science-part-1-d074f633e07c
  - label: Read part 2
    url: https://medium.com/@rzkihdyh_/analyzing-consumer-loan-performance-clp-using-data-science-part-2-5980421ea680
cover: ../../assets/projects/consumer-loan-performance/cover.png
coverAlt: Gold coins under a percent sign in front of financial charts
hue: 52
order: 7
---

## Overview

Every loan approval comes down to one question: how likely is this borrower to repay? Too loose, and defaults pile up. Too strict, and the lender turns away good customers.

With Namira Aulia, Raisa Sakila, and Theresia Tarianingsih, I analyzed the Consumer Loan Performance dataset: 65,692 loans and 33 features covering loan terms, borrower demographics, credit history, and repayment behavior. The project had two parts: exploratory analysis to understand what drives risk, then models to **classify risky borrowers** and **predict interest rates**.

## What the data showed

We framed the analysis around questions a lender would actually ask. A few answers stood out:

- **Leverage compounds.** Default risk rose from about 7% for borrowers with very low debt-to-income (DTI) and loan-to-income (LTI) ratios to 16% when both were very high. A low DTI alone was not reassuring: with a very high LTI, risk still reached 14%. Affordable monthly payments can hide a loan that is too big for the borrower’s income, so both ratios need to be read together.

![Heatmap of default risk by DTI and LTI levels](../../assets/projects/consumer-loan-performance/dti-lti-heatmap.png)
*Default risk climbs as both ratios rise, and a low DTI does not cancel a high LTI.*

- **Pricing follows income and assets.** Higher incomes got lower interest rates across the board. Borrowers with a mortgage received the lowest rates, renters the highest.
- **Risk has a season.** Comparing normalized loan growth with normalized risk by month showed a vulnerable window from April to September, bottoming out in September, and the healthiest conditions in the fourth quarter. That suggests tighter credit controls mid-year and room for controlled growth at year-end.

![Monthly gap between loan growth and risk](../../assets/projects/consumer-loan-performance/risk-divergence.png)
*Green means loan growth outpaces risk; red means the opposite.*

- **Not every hunch holds.** We expected employment length to matter differently depending on the loan’s purpose. A two-way ANOVA found no significant interaction (F = 1.13, p = 0.14), so we treated the two as separate signals rather than building features around a link that wasn’t there.

## Modeling loan risk

Risky borrowers are rare in this data, which makes accuracy misleading: a model can look excellent by calling everyone safe. We used **F1-score on the risky class** as the main metric.

Our first attempt taught us more than our last. We shared one preprocessing pipeline across every model and preprocessed the training and test sets separately. The first limited models like CatBoost that handle categories natively. The second risked inconsistent transformations and leakage. After talking it through with our teaching assistant, each of us owned the preprocessing for our own model, fitted only on training data.

From there:

1. **Explore broadly first.** We tried CatBoost, XGBoost, LightGBM, HistGradientBoosting, and Random Forest with minimal preprocessing. I narrowed the field to XGBoost and HistGradientBoosting.
2. **Question the standard fix.** SMOTE gave inconsistent and sometimes worse results, so we dropped it for class weighting, which keeps the real data distribution.
3. **Fix the evaluation, not just the model.** I optimized a teammate’s HistGradientBoosting baseline whose score swung depending on the random split. Stratified k-fold cross-validation, a decision threshold tuned on out-of-fold predictions, and predictions averaged across folds made the results stable.

The biggest lesson was that model complexity wasn’t the bottleneck. How we validated and where we set the threshold mattered more than which algorithm we picked.

## Results

![Out-of-fold evaluation: accuracy 0.836, precision 0.370, recall 0.679, F1 0.479](../../assets/projects/consumer-loan-performance/classification-result.png)
*Out-of-fold performance of the final HistGradientBoosting model.*

- **Recall of 0.68 on risky borrowers:** the model catches about 7 in 10 of them.
- **Precision of 0.37:** a deliberate trade-off. In lending, reviewing extra borderline cases is cheaper than missing a borrower who defaults.
- **Out-of-fold F1 of 0.479 against 0.481 on the Kaggle public leaderboard.** The near-match shows the validation setup predicts real performance, and the model ranked first among all teams.

For interest rates, XGBoost, LightGBM, CatBoost, and Random Forest all reached R² above 0.99, with CatBoost and LightGBM marginally ahead. When every algorithm performs this well, the gains come from cleaning and feature engineering, not from model choice.

![Regression results for the four models](../../assets/projects/consumer-loan-performance/regression-result.png)
*Interest-rate models: near-identical R² across algorithms.*

## What I took away

- Choose the metric from the business cost of each mistake, not by habit.
- A popular technique like SMOTE is a hypothesis to test, not a default.
- A good score on one split is luck until cross-validation says otherwise.
