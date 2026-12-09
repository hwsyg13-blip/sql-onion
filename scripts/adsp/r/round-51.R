options(width=72)
set.seed(5101)
# Q32 잔차 정규성
x <- runif(60, 0, 10); y <- 3 + 2*x + rexp(60, 0.5) - 2
fit <- lm(y ~ x)
cat("=== Q32 ===\n"); print(shapiro.test(residuals(fit)))
# Q33 교호작용
n <- 200; tv <- round(runif(n, 0, 300), 1); radio <- round(runif(n, 0, 50), 1)
sales <- round(6.7 + 0.019*tv + 0.03*radio + 0.0011*tv*radio + rnorm(n, 0, 0.9), 2)
cat("=== Q33 ===\n"); print(summary(lm(sales ~ tv * radio)))
# Q34 학습 기록 요약
days   <- c(3,8,15,20,26,31,35,40,44,47,50,52,55,57,58,60,61,62,63,64)
solved <- c(20,45,80,110,150,170,210,240,260,290,300,330,350,360,370,385,390,400,410,415)
cat("=== Q34 ===\n"); print(summary(data.frame(days, solved))); cat("IQR", IQR(days), IQR(solved), "\n")
# Q35 S자 단조 증가
x35 <- seq(-5, 5, by = 0.5); y35 <- 1/(1 + exp(-1.5*x35))
cat("=== Q35 ===\n"); cat("pearson", round(cor(x35, y35), 4), "spearman", cor(x35, y35, method = "spearman"), "\n")
