options(width = 44)
# Q21 택배 상자 28개 무게(kg) 요약
w21 <- c(1.2, 1.5, 1.8, 2.0, 2.1, 2.3, 2.4, 2.6, 2.7, 2.9, 3.0, 3.1, 3.3, 3.4,
         3.6, 3.8, 4.0, 4.2, 4.5, 4.9, 5.3, 5.8, 6.4, 7.2, 8.5, 9.4, 12.6, 15.4)
cat("=== Q21 ===\n"); print(summary(w21)); print(round(sd(w21), 3)); print(boxplot.stats(w21)$out)

# Q23 학생 40명: 공부 시간, 시험 점수, 휴대폰 사용 시간, 수면 시간
set.seed(4523)
n <- 40
study <- round(runif(n, 1, 10), 1)
phone <- round(pmax(0.5, 8 - 0.6 * study + rnorm(n, 0, 1.2)), 1)
score <- round(45 + 4.5 * study - 1.5 * phone + rnorm(n, 0, 6))
sleep <- round(rnorm(n, 7, 0.8), 1)
d23 <- data.frame(study, score, phone, sleep)
cat("=== Q23 ===\n"); print(round(cor(d23), 3))

# Q24 매장 30곳 매출(백만 원) ~ 광고비 + 면적 + 직원 수
set.seed(4524)
n <- 30
ad <- round(runif(n, 1, 10), 1)
area <- round(runif(n, 50, 200))
staff <- sample(3:12, n, replace = TRUE)
sales <- round(20 + 6 * ad + 0.3 * area + rnorm(n, 0, 8), 1)
fit24 <- lm(sales ~ ad + area + staff)
s24 <- summary(fit24)
cf24 <- round(coef(s24), 4); colnames(cf24) <- c("Est", "SE", "t", "p")
cat("=== Q24 ===\n"); print(cf24)
cat("R2:", round(s24$r.squared, 4), " adjR2:", round(s24$adj.r.squared, 4), "\n")
f <- s24$fstatistic
cat("F:", round(f[1], 2), "on", f[2], "and", f[3], "DF, p:", signif(pf(f[1], f[2], f[3], lower.tail = FALSE), 3), "\n")

# Q36 기온(도) → 아이스크림 판매량(개), 12일
temp <- c(18, 20, 21, 23, 24, 25, 26, 28, 29, 30, 32, 33)
ice <- c(52, 61, 65, 70, 78, 80, 86, 92, 97, 101, 110, 113)
fit36 <- lm(ice ~ temp)
cf36 <- round(coef(summary(fit36)), 4); colnames(cf36) <- c("Est", "SE", "t", "p")
cat("=== Q36 ===\n"); print(cf36)

# Q40 도시 20곳 생활 지표 5개 주성분 분석
set.seed(4540)
n <- 20
g1 <- rnorm(n); g2 <- rnorm(n)
d40 <- data.frame(rent = g1 + rnorm(n, 0, .35), price = g1 + rnorm(n, 0, .4),
                  wage = g1 + rnorm(n, 0, .5), park = g2 + rnorm(n, 0, .4),
                  air = g2 + rnorm(n, 0, .45))
pc40 <- prcomp(d40, scale. = TRUE)
cat("=== Q40 ===\n"); print(round(summary(pc40)$importance, 3))
