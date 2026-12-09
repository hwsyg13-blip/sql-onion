options(width=72)
set.seed(4801)
# Q31 paired t: 12명, 앱 사용 전/후 모의고사 점수
before <- c(52,61,48,70,55,63,58,66,49,72,60,57)
after  <- c(58,64,55,71,62,63,65,70,50,79,66,61)
cat("=== Q31 ===\n"); print(t.test(after, before, paired=TRUE))
# Q33 multiple regression: 매장 120곳
n<-120
ad <- round(runif(n,1,20),1)          # 광고비(백만원)
area <- round(runif(n,30,200))        # 면적(m2)
staff <- sample(2:12,n,replace=TRUE)  # 직원수
sales <- round(15 + 2.4*ad + 0.12*area + 0.3*staff + rnorm(n,0,9),1)
d33 <- data.frame(sales,ad,area,staff)
cat("=== Q33 ===\n"); print(summary(lm(sales~ad+area+staff,data=d33)))
# Q37 ANOVA: 학습법 4종, 각 8명
m <- c(A=68,B=72,C=75,D=69)
g <- factor(rep(names(m),each=8))
score <- round(rep(m,each=8)+rnorm(32,0,4))
cat("=== Q37 ===\n"); print(summary(aov(score~g)))
print(tapply(score,g,mean))
# Q32 PCA
x1<-rnorm(80); x2<-x1*0.8+rnorm(80,0,0.5); x3<-rnorm(80); x4<-x3*0.6+rnorm(80,0,0.8); x5<-rnorm(80)
p<-prcomp(data.frame(x1,x2,x3,x4,x5),scale.=TRUE)
cat("=== Q32 ===\n"); print(summary(p))
# Q21 boxplot stats
v21 <- c(12,15,17,18,18,20,21,22,23,25,26,28,45)
cat("=== Q21 ===\n"); print(quantile(v21)); print(IQR(v21)); print(boxplot.stats(v21)$out)
# Q22 outlier rules
v22 <- c(31,33,34,35,35,36,37,38,39,58)
cat("=== Q22 ===\n"); print(c(mean=mean(v22),sd=sd(v22),se=sd(v22)/sqrt(10))); print(quantile(v22)); 
# Q23 단일표본 t
w <- c(497.1,498.4,496.2,499.0,497.8,495.9,498.7,497.3,499.5,496.8,498.1,497.6,496.4,498.9,497.0,498.2)
cat("=== Q23 ===\n"); print(t.test(w, mu=500))
# Q27 교차분석
tb <- matrix(c(42,35,23, 25,30,45), nrow=2, byrow=TRUE, dimnames=list(gender=c("M","F"), plan=c("basic","standard","premium")))
cat("=== Q27 ===\n"); print(chisq.test(tb)); print(round(chisq.test(tb)$expected,1))
