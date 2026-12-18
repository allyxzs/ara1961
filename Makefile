.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1961 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1961 demo
grafico:
	./bin/ara1961 grafico assets/grafico.svg
serve:
	./bin/ara1961 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1961 grafico /tmp/ara1961-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1961-grafico-check.svg
	./bin/ara1961 demo > /dev/null
	./bin/ara1961 bento exemplo/bento.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
