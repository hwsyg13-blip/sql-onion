options(width=72)
# Q21 결측값 평균 대체: 고객 20명 월 방문 횟수(NA 5개)
v21 <- c(4, 7, NA, 5, 9, 6, NA, 3, 8, 5, NA, 6, 10, 4, NA, 7, 5, NA, 6, 8)
imp <- ifelse(is.na(v21), mean(v21, na.rm = TRUE), v21)
cat("=== Q21 ===\n"); options(width=34); print(v21); options(width=72)
cat("n_obs:", sum(!is.na(v21)), " mean:", round(mean(v21, na.rm = TRUE), 3), " sd:", round(sd(v21, na.rm = TRUE), 3), "\n")
cat("after mean imputation\nn:", length(imp), " mean:", round(mean(imp), 3), " sd:", round(sd(imp), 3), "\n")

# Q26 일표본 t-검정: 생수 500mL 표시, 15병 실측
w26 <- c(501.2, 498.7, 500.9, 499.4, 502.1, 499.8, 500.6, 498.9, 501.5, 500.2, 499.1, 501.8, 500.4, 499.6, 500.9)
cat("=== Q26 ===\n"); print(t.test(w26, mu = 500))

# Q27 사분위수: 하루 걸음 수(천 보) 16명
v27 <- c(2.1, 3.4, 4.0, 4.8, 5.2, 5.5, 6.1, 6.4, 6.8, 7.0, 7.3, 7.9, 8.6, 9.2, 11.5, 14.8)
cat("=== Q27 ===\n"); print(quantile(v27)); print(IQR(v27))

# Q29 상관 검정: 주간 운동 시간과 안정 시 심박수, 20명
set.seed(4629)
ex <- round(runif(20, 0, 10), 1)
hr <- round(78 - 1.6 * ex + rnorm(20, 0, 3.2))
cat("=== Q29 ===\n"); print(cor.test(ex, hr))

# Q35 로지스틱 회귀: 카드 연체(1) ~ 잔액(백만 원) + 소득(천만 원), 500명
set.seed(4635)
n <- 500
bal <- round(runif(n, 0, 25), 1)
inc <- round(runif(n, 2, 12), 1)
p <- 1 / (1 + exp(-(-6 + 0.45 * bal - 0.02 * inc)))
dft <- rbinom(n, 1, p)
cat("=== Q35 ===\n"); fit35 <- glm(dft ~ bal + inc, family = binomial); print(round(coef(summary(fit35))[, c(1, 4)], 4))
cat("exp(coef):\n"); print(round(exp(coef(fit35)), 4))
