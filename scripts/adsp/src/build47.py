import sys; sys.path.insert(0,'.')
from common import save
from r47a import A
from r47b import B
save(47,'2025-11','ADsP 제47회(2025년 11월) 복원 기반. 공개 복원 자료(풀이 사이트)로 문항 번호별 출제 주제만 확인하고, 문장·예시·데이터·해설은 모두 새로 썼다. 2025년 회차는 공개 복원본이 적어 주제 대조 출처가 한 곳이다. 3과목 통계 출력은 직접 만든 데이터로 R 에서 실행한 결과다(scripts/adsp/r/round-47.R).', A+B)
