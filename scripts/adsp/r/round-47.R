options(width=44)
# Q23 상자그림 울타리: 편의점 14곳의 하루 폐기 도시락 수
v23 <- c(6, 9, 10, 11, 12, 12, 13, 14, 15, 16, 17, 18, 29, 35)
cat("=== Q23 ===\n"); print(summary(v23)); print(IQR(v23)); print(boxplot.stats(v23)$out)

# Q30 주성분 분석: 고객 설문 6문항 200명
set.seed(4730)
n <- 200
f1 <- rnorm(n); f2 <- rnorm(n); f3 <- rnorm(n)
d30 <- data.frame(q1 = f1 + rnorm(n, 0, .45), q2 = f1 + rnorm(n, 0, .5), q3 = f2 + rnorm(n, 0, .5),
                  q4 = f2 + rnorm(n, 0, .6), q5 = f3 + rnorm(n, 0, .8), q6 = rnorm(n))
p30 <- prcomp(d30, scale. = TRUE)
cat("=== Q30 ===\n"); options(width=40); print(summary(p30)); options(width=44)

# Q31 단순회귀 분산분석표: 공부 시간 → 점수, 12명
h31 <- c(2, 3, 3, 4, 5, 5, 6, 7, 7, 8, 9, 10)
s31 <- c(52, 55, 61, 58, 66, 63, 70, 69, 75, 74, 80, 83)
f31 <- lm(s31 ~ h31)
cat("=== Q31 ===\n"); print(anova(f31)); cat("Residual standard error:", round(summary(f31)$sigma, 3), "\n")

# Q32 다중공선성 VIF: 아파트 실거래가 150건
set.seed(4732)
n <- 150
area <- round(runif(n, 40, 135))
rooms <- round(area / 30 + rnorm(n, 0, .22), 1)
age <- round(runif(n, 1, 35))
dist <- round(runif(n, .2, 3), 1)
price <- round(2 + .09 * area + .3 * rooms - .05 * age - .6 * dist + rnorm(n, 0, 1), 2)
d32 <- data.frame(price, area, rooms, age, dist)
vif <- sapply(c("area", "rooms", "age", "dist"), function(v) {
  r2 <- summary(lm(as.formula(paste(v, "~ .")), data = d32[, -1]))$r.squared; 1 / (1 - r2) })
cat("=== Q32 ===\n"); print(round(vif, 3))

# Q34 독립표본 t-검정(Welch): 강남점 vs 판교점 고객 만족도
gn <- c(78, 82, 75, 88, 80, 79, 85, 77, 83, 81, 86, 76)
pg <- c(74, 79, 70, 77, 72, 81, 75, 73, 78, 71, 76, 80)
cat("=== Q34 ===\n"); print(t.test(gn, pg))

# Q35 단순회귀: 앱 푸시 발송 수(천 건) → 신규 주문 수, 30일
set.seed(4735)
push <- round(runif(30, 5, 40))
order <- round(120 + 3.1 * push + rnorm(30, 0, 28))
cat("=== Q35 ===\n"); print(summary(lm(order ~ push)))

# Q37 피어슨 vs 스피어만: 마케팅 예산 → 방문자 (포화 곡선)
x37 <- c(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12)
y37 <- round(1000 * (1 - exp(-0.6 * x37)) + c(5, -8, 6, -3, 4, -6, 2, 3, -1, 2, -2, 1))
cat("=== Q37 ===\n"); print(y37)
cat("pearson :", round(cor(x37, y37), 4), "\n"); cat("spearman:", round(cor(x37, y37, method = "spearman"), 4), "\n")

# Q39 더미변수 다중회귀: 카페 매장 90곳 월매출(백만 원) ~ 좌석 수 + 역세권 여부
set.seed(4739)
n <- 90
seats <- round(runif(n, 10, 80))
station <- factor(sample(c("No", "Yes"), n, replace = TRUE, prob = c(.55, .45)))
sales <- round(8 + 0.42 * seats + 9.5 * (station == "Yes") + rnorm(n, 0, 6), 1)
cat("=== Q39 ===\n"); print(summary(lm(sales ~ seats + station)))

# Q46 스크리 도표: 직무 역량 진단 10문항 300명
set.seed(4746)
n <- 300
g1 <- rnorm(n); g2 <- rnorm(n); g3 <- rnorm(n)
d46 <- data.frame(a1 = g1 + rnorm(n, 0, .5), a2 = g1 + rnorm(n, 0, .55), a3 = g1 + rnorm(n, 0, .6), a4 = g1 + rnorm(n, 0, .7),
                  b1 = g2 + rnorm(n, 0, .5), b2 = g2 + rnorm(n, 0, .6), b3 = g2 + rnorm(n, 0, .7),
                  c1 = g3 + rnorm(n, 0, .6), c2 = g3 + rnorm(n, 0, .7), c3 = rnorm(n))
ev <- prcomp(d46, scale. = TRUE)$sdev^2
cat("=== Q46 ===\n"); options(width = 36); print(round(ev, 3)); options(width = 72)
