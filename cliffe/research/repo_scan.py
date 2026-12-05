import csv, json, urllib.request, concurrent.futures, time
queries = {
"WhatsApp Cloud API": 'whatsapp cloud api in:name,description archived:false stars:>4',
"Legal research and NLP": 'legal rag in:name,description,readme archived:false stars:>25',
"Document extraction": 'pdf text extraction in:name,description archived:false stars:>90',
"Search and retrieval": 'rag retrieval in:name,description archived:false stars:>250',
"Model serving": 'llm inference in:name,description archived:false stars:>200',
"RAG evaluation": 'rag evaluation in:name,description archived:false stars:>40',
"Durable background jobs": 'job queue in:name,description archived:false stars:>100',
"Laws.Africa tooling": 'org:laws-africa archived:false',
"Swahili and African NLP": 'swahili nlp OR african nlp in:name,description archived:false stars:>3',
}
def search(item):
    label, query = item
    url = 'https://api.github.com/search/repositories?' + urllib.parse.urlencode(dict(q=query,per_page=19,sort='stars',order='desc'))
    for attempt in range(3):
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'Cliffe-repository-discovery','Accept':'application/vnd.github+json'})
            with urllib.request.urlopen(req,timeout=22) as response:
                return label, json.load(response)['items']
        except Exception as error:
            if attempt == 2:
                print(label, error)
                return label, []
            time.sleep(7)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results=list(pool.map(search,queries.items()))
seen=set()
with open('Cliffe_GitHub_Research.csv','w',encoding='utf-8-sig',newline='') as output:
    writer=csv.writer(output)
    writer.writerow(['Category','Repository','URL','Description','License (GitHub metadata)','Stars at retrieval','Updated at (GitHub metadata)','Screening decision'])
    for label, rows in results:
        for row in rows:
            key=row['full_name'].lower()
            if key in seen or row['fork'] or row['archived']:
                continue
            seen.add(key)
            decision = {'WhatsApp Cloud API':'Protocol reference only. Use the official Meta API and confirm repository affiliation.', 'Laws.Africa tooling':'Review upstream licensing and API access before any integration.', 'Legal research and NLP':'Methods reference. Verify jurisdiction, rights and provenance before reuse.'}.get(label, 'Candidate for later evaluation. No runtime dependency.')
            clean=lambda value: "'"+str(value) if str(value).startswith(('=','+','-','@','\t','\r')) else value
            writer.writerow([label,row['full_name'],row['html_url'],clean(row['description'] or ''),(row['license'] or {}).get('spdx_id','Unspecified'),row['stargazers_count'],row['updated_at'],decision])
    print(len(seen), [(label,len(rows)) for label,rows in results])
