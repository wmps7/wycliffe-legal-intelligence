from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request,urlopen
import csv,json

p='Cliffe_GitHub_Research.csv'
with open(p,encoding='utf-8-sig') as f:
    table=csv.DictReader(f)
    records=list(table)
    fields=table.fieldnames

suspect={
'public-apis/public-apis','awesome-selfhosted/awesome-selfhosted','msitarzewski/agency-agents',
'ripienaar/free-for-dev','punkpeye/awesome-mcp-servers','deepseek-ai/awesome-deepseek-integration',
'VoltAgent/awesome-agent-skills','seaweedfs/seaweedfs','spmallick/learnopencv',
'Don-No7/Hack-SQL','TarrySingh/Artificial-Intelligence-Deep-Learning-Machine-Learning-Tutorials',
'laws-africa/django-sass-processor-dart-sass','laws-africa/steampipe-plugin-xero',
'laws-africa/update-python-dependencies','laws-africa/best-practices.md','laws-africa/laws-africa.github.io',
'SmartFlowAI/EmoLLM','yigit/android-priority-jobqueue','path/android-priority-jobqueue','felixmosh/bull-board',
'kubernetes-sigs/kueue','tarxemo/tarxemo','Enriquefft/openclaw-kapso-whatsapp',
'ashishpatel26/500-AI-Agents-Projects','Hannibal046/Awesome-LLM','JuniverseCoder/MinerU2PPT'
}
shortlist={
'fbsamples/whatsapp-api-examples':'Selected reference for official API examples. Cliffe uses Meta directly.',
'laws-africa/knowledge-base-examples':'Potential managed legal retrieval. Verify commercial permissions and access before integration.',
'laws-africa/indigo':'Reference for legal publishing, amendments and point-in-time editions.',
'laws-africa/cobalt':'Reference for Akoma Ntoso legal document structure.',
'laws-africa/peachjam':'Reference for legal portal architecture, document metadata and judgments.',
'deepset-ai/haystack':'Optional retrieval framework for a larger, licensed corpus.',
'vibrantlabsai/ragas':'Evaluation shortlist. Pair with human Tanzanian legal review.',
'vllm-project/vllm':'Optional model host. Verify model terms and assess Kiswahili performance.',
'ggml-org/llama.cpp':'Optional local model host. No bundled model.',
'AnswerDotAI/RAGatouille':'Optional reranking candidate. Benchmark recall for Tanzanian materials.',
}
new_repos={
'freelawproject/courtlistener':'Legal citation, judgment metadata and search architecture. US material only.',
'freelawproject/eyecite':'Citation extraction reference. Test and adapt for Tanzanian citations.',
'lexpredict/lexpredict-lexnlp':'Legal NLP reference. Review licence and language scope.',
'maastrichtlawtech/BSARD':'Case study in statutory article retrieval. Foreign source data.',
'masakhane-io/masakhane-mt':'African language translation research. Evaluate Kiswahili separately.',
'masakhane-io/masakhane-ner':'African language named entity recognition research.',
'masakhane-io/masakhane-pos':'African language tagging research.',
'ollama/ollama':'Optional model host for a compatible endpoint, with a model supplied separately.',
'qdrant/qdrant':'Optional vector search for a large legally sourced corpus.',
'meilisearch/meilisearch':'Optional full-text search for an expanded corpus.',
'tesseract-ocr/tesseract':'OCR candidate for authorized scans. Preserve page numbers and verify extracted text.',
'docling-project/docling':'Document extraction and layout shortlist. No bundled source corpus.',
'promptfoo/promptfoo':'AI routing and policy regression evaluation shortlist.',
}
def metadata(pair):
    repo,note=pair
    try:
        req=Request('https://api.github.com/repos/'+repo,headers={'User-Agent':'Cliffe-repository-discovery'})
        with urlopen(req,timeout=8) as response:
            r=json.load(response)
        if r['archived'] or r['fork']:
            return None
        description=r['description'] or ''
        row=['Additional shortlist',r['full_name'],r['html_url'],("'"+description if description.startswith(('=','+','-','@','\t','\r')) else description),(r['license'] or {}).get('spdx_id','Unspecified'),r['stargazers_count'],r['updated_at'],note]
        return dict(zip(fields,row))
    except Exception as error:
        print(repo,error)
        return None
with ThreadPoolExecutor(max_workers=5) as pool:
    extra=list(pool.map(metadata,new_repos.items()))
result=[]
for r in records:
    repo=r['Repository']
    if repo in suspect:
        continue
    if r['Category']=='Legal research and NLP':
        r['Category']='Legal and AI research references'
    if repo in shortlist:
        r['Screening decision']=shortlist[repo]
    result.append(r)
seen={r['Repository'].lower() for r in result}
result.extend(r for r in extra if r and r['Repository'].lower() not in seen)
with open(p,'w',encoding='utf-8-sig',newline='') as f:
    out=csv.DictWriter(f,fieldnames=fields)
    out.writeheader()
    out.writerows(result)
print(len(result),Counter(r['Category'] for r in result))
assert len(result)>100
