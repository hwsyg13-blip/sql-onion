import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import save
from r50a import A
from r50b import B
save(50, '2026-08-08', 'ADsP 제50회(2026-08-08) 복원 기반. 공개 복원 자료로 출제 주제만 확인하고 문장·예시·데이터·해설은 새로 썼다. R 출력은 scripts/adsp/r/round-50.R 실행 결과다.', A+B)
