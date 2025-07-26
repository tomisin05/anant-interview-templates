# Mortgage Calculator Widget

## Overview

This project involves building a **simple mortgage calculator** that allows users to input a loan amount, annual interest rate, and loan term. The calculator then computes:

- Monthly mortgage payment
- Total payment amount
- Total interest paid

This widget can serve as a useful tool for understanding mortgage costs and planning finances.

---

## User Inputs

The user should be able to input the following:

- **Loan amount ($)**
- **Annual interest rate (%)** (also known as the Annual Percentage Rate or APR)
- **Loan term (in years)**

---

## Output Calculations

Using the inputs provided, the calculator must compute:

- **Monthly mortgage payment**
- **Total payment amount**
- **Total interest paid**

---

## Formula Used

To calculate the **monthly mortgage payment (M)**, use the following formula:

M = P * [i(1 + i)^n] / [(1 + i)^n – 1]

Where:
- `M` = Monthly mortgage payment  
- `P` = Loan amount  
- `i` = Monthly interest rate = APR / 12  
- `n` = Total number of monthly payments = loan term (in years) × 12

---

## Example Calculation

For example, with:
- Loan amount = $250,000  
- APR = 6%  
- Loan term = 30 years  

You would calculate:
- `i = 0.06 / 12 = 0.005`
- `n = 30 × 12 = 360`

Then plug into the formula to get the monthly payment.

---




Here's an example of **Google's mortgage calculator** 

![Google Mortgage Calculator](public/google-mortgage-calculator-example.png)