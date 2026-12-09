import sys; sys.path.insert(0,'.')
from common import save
from r48a import A
from r48b import B
save(48,'2026-02','ADsP 제48회(2026년 2월, 정확한 시행일 미확인) 복원 기반. 공개 복원 자료(커뮤니티·블로그·풀이 사이트)를 문항 번호별로 대조해 "무엇을 물었는지"만 확인하고, 문장·예시·데이터·해설은 모두 새로 썼다. 3과목 통계 출력은 직접 만든 데이터로 R 4.3.3에서 실행한 결과다(scripts/adsp/r/round-48.R).', A+B)
