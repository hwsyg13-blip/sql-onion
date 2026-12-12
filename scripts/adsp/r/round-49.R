options(width=72)
# Q30 단순회귀: 공부시간(hours) -> 점수(score)
hours <- c(2,3,3,4,5,5,6,7,7,8,9,10)
score <- c(55,58,62,60,66,64,70,71,75,74,80,83)
cat("=== Q30 ===\n"); print(summary(lm(score ~ hours)))
# Q32 기록 향상폭(초) 20개
gain <- c(-1.2,-0.8,-0.5,-0.3,-0.1,0.0,0.4,0.6,0.8,0.9,1.0,1.1,1.3,1.6,1.9,2.2,2.6,3.1,3.8,4.6)
cat("=== Q32 ===\n"); print(summary(gain))
# Q34 매장 데이터 3변수
visits <- c(120,135,128,142,150,138,131,126,145,160,133,129,140,137,310)
adcost <- c(3.1,2.8,3.5,3.0,2.9,3.3,3.2,2.7,3.4,3.6,3.0,3.1,2.9,3.2,3.3)
sales  <- c(41,44,39,47,52,45,43,40,48,55,44,42,46,45,12)
d <- data.frame(visits, adcost, sales)
cat("=== Q34 ===\n"); print(summary(d))
for (v in names(d)) { q <- quantile(d[[v]], c(.25,.75)); i <- diff(q); cat(v, "fence", q[1]-1.5*i, q[2]+1.5*i, "out:", boxplot.stats(d[[v]])$out, "\n") }
