"""_phonetics.py - 简化英式/美式音标推导器"""
from __future__ import annotations
from typing import Dict, Tuple, List

# 常见词硬编码（避免启发式出错）
DIRECT: Dict[str, Tuple[str, str]] = {
    # family / people
    "father": ("/ˈfɑːðə/", "/ˈfɑːðər/"), "mother": ("/ˈmʌðə/", "/ˈmʌðər/"),
    "parent": ("/ˈpeərənt/", "/ˈperənt/"), "brother": ("/ˈbrʌðə/", "/ˈbrʌðər/"),
    "sister": ("/ˈsɪstə/", "/ˈsɪstər/"), "sibling": ("/ˈsɪblɪŋ/", "/ˈsɪblɪŋ/"),
    "son": ("/sʌn/", "/sʌn/"), "daughter": ("/ˈdɔːtə/", "/ˈdɔːtər/"),
    "child": ("/tʃaɪld/", "/tʃaɪld/"), "baby": ("/ˈbeɪbi/", "/ˈbeɪbi/"),
    "toddler": ("/ˈtɒdlə/", "/ˈtɑːdlər/"), "infant": ("/ˈɪnfənt/", "/ˈɪnfənt/"),
    "teenager": ("/ˈtiːneɪdʒə/", "/ˈtiːneɪdʒər/"), "adult": ("/ˈædʌlt/", "/əˈdʌlt/"),
    "elder": ("/ˈeldə/", "/ˈeldər/"), "ancestor": ("/ˈænsestə/", "/ˈænsestər/"),
    "grandfather": ("/ˈɡrænfɑːðə/", "/ˈɡrænfɑːðər/"),
    "grandmother": ("/ˈɡrænmʌðə/", "/ˈɡrænmʌðər/"),
    "grandparent": ("/ˈɡrænpeərənt/", "/ˈɡrænperənt/"),
    "grandchild": ("/ˈɡræntʃaɪld/", "/ˈɡræntʃaɪld/"),
    "grandson": ("/ˈɡrænsʌn/", "/ˈɡrænsʌn/"),
    "granddaughter": ("/ˈɡrændɔːtə/", "/ˈɡrænddɔːtər/"),
    "uncle": ("/ˈʌŋkl/", "/ˈʌŋkl/"), "aunt": ("/ɑːnt/", "/ænt/"),
    "cousin": ("/ˈkʌzn/", "/ˈkʌzn/"), "nephew": ("/ˈnefjuː/", "/ˈnefjuː/"),
    "niece": ("/niːs/", "/niːs/"), "husband": ("/ˈhʌzbənd/", "/ˈhʌzbənd/"),
    "wife": ("/waɪf/", "/waɪf/"), "spouse": ("/spaʊs/", "/spaʊs/"),
    "partner": ("/ˈpɑːtnə/", "/ˈpɑːrtnər/"),
    "marriage": ("/ˈmærɪdʒ/", "/ˈmærɪdʒ/"), "wedding": ("/ˈwedɪŋ/", "/ˈwedɪŋ/"),
    "bride": ("/braɪd/", "/braɪd/"), "groom": ("/ɡruːm/", "/ɡruːm/"),
    "bridesmaid": ("/ˈbraɪdzmeɪd/", "/ˈbraɪdzmeɪd/"),
    "best man": ("/best mæn/", "/best mæn/"), "honeymoon": ("/ˈhʌnimuːn/", "/ˈhʌnimuːn/"),
    "twin": ("/twɪn/", "/twɪn/"), "triplet": ("/ˈtrɪplət/", "/ˈtrɪplət/"),
    "newborn": ("/ˈnjuːbɔːn/", "/ˈnuːbɔːrn/"), "orphan": ("/ˈɔːfn/", "/ˈɔːrfn/"),
    "family": ("/ˈfæməli/", "/ˈfæməli/"), "relative": ("/ˈrelətɪv/", "/ˈrelətɪv/"),
    "kin": ("/kɪn/", "/kɪn/"), "folk": ("/fəʊk/", "/foʊk/"), "people": ("/ˈpiːpl/", "/ˈpiːpl/"),
    "person": ("/ˈpɜːsn/", "/ˈpɜːrsn/"), "human": ("/ˈhjuːmən/", "/ˈhuːmən/"),
    "friend": ("/frend/", "/frend/"), "buddy": ("/ˈbʌdi/", "/ˈbʌdi/"),
    "pal": ("/pæl/", "/pæl/"), "neighbor": ("/ˈneɪbə/", "/ˈneɪbər/"),
    "colleague": ("/ˈkɒliːɡ/", "/ˈkɑːliːɡ/"),
    "co-worker": ("/ˈkəʊ ˌwɜːkə/", "/ˈkoʊ ˌwɜːrkər/"),
    "classmate": ("/ˈklɑːsmeɪt/", "/ˈklæsmeɪt/"), "roommate": ("/ˈruːmmeɪt/", "/ˈruːmmeɪt/"),
    "stranger": ("/ˈstreɪndʒə/", "/ˈstreɪndʒər/"), "acquaintance": ("/əˈkweɪntəns/", "/əˈkweɪntəns/"),
    # daily routine / house
    "wake": ("/weɪk/", "/weɪk/"), "sleep": ("/sliːp/", "/sliːp/"),
    "asleep": ("/əˈsliːp/", "/əˈsliːp/"), "nap": ("/næp/", "/næp/"),
    "doze": ("/dəʊz/", "/doʊz/"), "snore": ("/snɔː/", "/snɔːr/"),
    "yawn": ("/jɔːn/", "/jɔːn/"), "dream": ("/driːm/", "/driːm/"),
    "nightmare": ("/ˈnaɪtmeə/", "/ˈnaɪtmer/"), "rise": ("/raɪz/", "/raɪz/"),
    "arise": ("/əˈraɪz/", "/əˈraɪz/"), "stretch": ("/stretʃ/", "/stretʃ/"),
    "rest": ("/rest/", "/rest/"), "relax": ("/rɪˈlæks/", "/rɪˈlæks/"),
    "relaxation": ("/ˌriːlækˈseɪʃn/", "/ˌriːlækˈseɪʃn/"),
    "dress": ("/dres/", "/dres/"), "bathe": ("/beɪð/", "/beɪð/"),
    "bath": ("/bɑːθ/", "/bæθ/"), "shower": ("/ˈʃaʊə/", "/ˈʃaʊər/"),
    "toilet": ("/ˈtɔɪlət/", "/ˈtɔɪlət/"), "towel": ("/ˈtaʊəl/", "/ˈtaʊəl/"),
    "soap": ("/səʊp/", "/soʊp/"), "sink": ("/sɪŋk/", "/sɪŋk/"),
    "brush": ("/brʌʃ/", "/brʌʃ/"), "comb": ("/kəʊm/", "/koʊm/"),
    "mirror": ("/ˈmɪrə/", "/ˈmɪrər/"), "bathroom": ("/ˈbɑːθruːm/", "/ˈbæθruːm/"),
    "housework": ("/ˈhaʊswɜːk/", "/ˈhaʊswɜːrk/"),
    "chore": ("/tʃɔː/", "/tʃɔːr/"), "tidy": ("/ˈtaɪdi/", "/ˈtaɪdi/"),
    "clean": ("/kliːn/", "/kliːn/"), "sweep": ("/swiːp/", "/swiːp/"),
    "mop": ("/mɒp/", "/mɑːp/"), "wipe": ("/waɪp/", "/waɪp/"),
    "dust": ("/dʌst/", "/dʌst/"), "vacuum": ("/ˈvækjuːm/", "/ˈvækjuːm/"),
    "laundry": ("/ˈlɔːndri/", "/ˈlɔːndri/"), "iron": ("/ˈaɪən/", "/ˈaɪərn/"),
    "wash": ("/wɒʃ/", "/wɑːʃ/"), "rinse": ("/rɪns/", "/rɪns/"),
    "scrub": ("/skrʌb/", "/skrʌb/"), "polish": ("/ˈpɒlɪʃ/", "/ˈpɑːlɪʃ/"),
    "sew": ("/səʊ/", "/soʊ/"), "mend": ("/mend/", "/mend/"),
    "repair": ("/rɪˈpeə/", "/rɪˈper/"), "fix": ("/fɪks/", "/fɪks/"),
    "paint": ("/peɪnt/", "/peɪnt/"), "decorate": ("/ˈdekəreɪt/", "/ˈdekəreɪt/"),
    "arrange": ("/əˈreɪndʒ/", "/əˈreɪndʒ/"), "organize": ("/ˈɔːɡənaɪz/", "/ˈɔːrɡənaɪz/"),
    "sort": ("/sɔːt/", "/sɔːrt/"), "stack": ("/stæk/", "/stæk/"),
    "pile": ("/paɪl/", "/paɪl/"), "trash": ("/træʃ/", "/træʃ/"),
    "garbage": ("/ˈɡɑːbɪdʒ/", "/ˈɡɑːrbɪdʒ/"), "rubbish": ("/ˈrʌbɪʃ/", "/ˈrʌbɪʃ/"),
    "recycle": ("/riːˈsaɪkl/", "/riːˈsaɪkl/"), "dispose": ("/dɪˈspəʊz/", "/dɪˈspoʊz/"),
    "germ": ("/dʒɜːm/", "/dʒɜːrm/"), "bug": ("/bʌɡ/", "/bʌɡ/"),
    "hygiene": ("/ˈhaɪdʒiːn/", "/ˈhaɪdʒiːn/"), "schedule": ("/ˈʃedjuːl/", "/ˈskedʒuːl/"),
    "routine": ("/ruːˈtiːn/", "/ruːˈtiːn/"), "habit": ("/ˈhæbɪt/", "/ˈhæbɪt/"),
    "custom": ("/ˈkʌstəm/", "/ˈkʌstəm/"), "agenda": ("/əˈdʒendə/", "/əˈdʒendə/"),
    "calendar": ("/ˈkælɪndə/", "/ˈkæləndər/"), "diary": ("/ˈdaɪəri/", "/ˈdaɪəri/"),
    "journal": ("/ˈdʒɜːnl/", "/ˈdʒɜːrnl/"), "bucket": ("/ˈbʌkɪt/", "/ˈbʌkɪt/"),
    "basin": ("/ˈbeɪsn/", "/ˈbeɪsn/"), "detergent": ("/dɪˈtɜːdʒənt/", "/dɪˈtɜːrdʒənt/"),
    "bleach": ("/bliːtʃ/", "/bliːtʃ/"), "sponge": ("/spʌndʒ/", "/spʌndʒ/"),
    "cloth": ("/klɒθ/", "/klɔːθ/"), "rag": ("/ræɡ/", "/ræɡ/"),
    "peel": ("/piːl/", "/piːl/"), "scrape": ("/skreɪp/", "/skreɪp/"),
    "fold": ("/fəʊld/", "/foʊld/"), "hang": ("/hæŋ/", "/hæŋ/"),
    "peg": ("/peɡ/", "/peɡ/"), "line": ("/laɪn/", "/laɪn/"),
    "stain": ("/steɪn/", "/steɪn/"), "remove": ("/rɪˈmuːv/", "/rɪˈmuːv/"),
    "room": ("/ruːm/", "/ruːm/"), "bedroom": ("/bedruːm/", "/bedruːm/"),
    "kitchen": ("/ˈkɪtʃɪn/", "/ˈkɪtʃɪn/"), "living room": ("/ˈlɪvɪŋ ruːm/", "/ˈlɪvɪŋ ruːm/"),
    "dining room": ("/ˈdaɪnɪŋ ruːm/", "/ˈdaɪnɪŋ ruːm/"),
    "study": ("/ˈstʌdi/", "/ˈstʌdi/"), "garage": ("/ˈɡærɑːdʒ/", "/ɡəˈrɑːdʒ/"),
    "attic": ("/ˈætɪk/", "/ˈætɪk/"), "basement": ("/ˈbeɪsmənt/", "/ˈbeɪsmənt/"),
    "balcony": ("/ˈbælkəni/", "/ˈbælkəni/"), "porch": ("/pɔːtʃ/", "/pɔːrtʃ/"),
    "garden": ("/ˈɡɑːdn/", "/ˈɡɑːrdn/"), "yard": ("/jɑːd/", "/jɑːrd/"),
    "lawn": ("/lɔːn/", "/lɔːn/"), "rake": ("/reɪk/", "/reɪk/"),
    "hedge": ("/hedʒ/", "/hedʒ/"), "shrub": ("/ʃrʌb/", "/ʃrʌb/"),
    "weed": ("/wiːd/", "/wiːd/"), "hoe": ("/həʊ/", "/hoʊ/"),
    "trowel": ("/ˈtraʊəl/", "/ˈtraʊəl/"), "prune": ("/pruːn/", "/pruːn/"),
    "gutter": ("/ˈɡʌtə/", "/ˈɡʌtər/"), "walk": ("/wɔːk/", "/wɔːk/"),
    "jog": ("/dʒɒɡ/", "/dʒɑːɡ/"), "errand": ("/ˈerənd/", "/ˈerənd/"),
    "grocery": ("/ˈɡrəʊsəri/", "/ˈɡroʊsəri/"), "shopping": ("/ˈʃɒpɪŋ/", "/ˈʃɑːpɪŋ/"),
    "appointment": ("/əˈpɔɪntmənt/", "/əˈpɔɪntmənt/"),
    "message": ("/ˈmesɪdʒ/", "/ˈmesɪdʒ/"), "remind": ("/rɪˈmaɪnd/", "/rɪˈmaɪnd/"),
    "morning": ("/ˈmɔːnɪŋ/", "/ˈmɔːrnɪŋ/"), "noon": ("/nuːn/", "/nuːn/"),
    "afternoon": ("/ˌɑːftəˈnuːn/", "/ˌæftərˈnuːn/"),
    "evening": ("/ˈiːvnɪŋ/", "/ˈiːvnɪŋ/"), "night": ("/naɪt/", "/naɪt/"),
    "midnight": ("/ˈmɪdnaɪt/", "/ˈmɪdnaɪt/"), "dawn": ("/dɔːn/", "/dɔːn/"),
    "dusk": ("/dʌsk/", "/dʌsk/"), "sunrise": ("/ˈsʌnraɪz/", "/ˈsʌnraɪz/"),
    "sunset": ("/ˈsʌnset/", "/ˈsʌnset/"), "weekday": ("/ˈwiːkdeɪ/", "/ˈwiːkdeɪ/"),
    "weekend": ("/ˌwiːkˈend/", "/ˌwiːkˈend/"), "monthly": ("/ˈmʌnθli/", "/ˈmʌnθli/"),
    "weekly": ("/ˈwiːkli/", "/ˈwiːkli/"), "daily": ("/ˈdeɪli/", "/ˈdeɪli/"),
    "hourly": ("/ˈaʊəli/", "/ˈaʊərli/"), "feed": ("/fiːd/", "/fiːd/"),
    "pet": ("/pet/", "/pet/"), "groom": ("/ɡruːm/", "/ɡruːm/"),
    "leash": ("/liːʃ/", "/liːʃ/"), "collar": ("/ˈkɒlə/", "/ˈkɑːlər/"),
    # food
    "rice": ("/raɪs/", "/raɪs/"), "noodle": ("/ˈnuːdl/", "/ˈnuːdl/"),
    "bread": ("/bred/", "/bred/"), "toast": ("/təʊst/", "/toʊst/"),
    "sandwich": ("/ˈsænwɪtʃ/", "/ˈsænwɪtʃ/"), "bun": ("/bʌn/", "/bʌn/"),
    "loaf": ("/ləʊf/", "/loʊf/"), "bagel": ("/ˈbeɪɡl/", "/ˈbeɪɡl/"),
    "pasta": ("/ˈpæstə/", "/ˈpɑːstə/"), "spaghetti": ("/spəˈɡeti/", "/spəˈɡeti/"),
    "soup": ("/suːp/", "/suːp/"), "stew": ("/stjuː/", "/stuː/"),
    "porridge": ("/ˈpɒrɪdʒ/", "/ˈpɔːrɪdʒ/"), "oat": ("/əʊt/", "/oʊt/"),
    "cereal": ("/ˈsɪəriəl/", "/ˈsɪriəl/"), "corn": ("/kɔːn/", "/kɔːrn/"),
    "maize": ("/meɪz/", "/meɪz/"), "wheat": ("/wiːt/", "/wiːt/"),
    "barley": ("/ˈbɑːli/", "/ˈbɑːrli/"), "rye": ("/raɪ/", "/raɪ/"),
    "grain": ("/ɡreɪn/", "/ɡreɪn/"), "flour": ("/ˈflaʊə/", "/ˈflaʊər/"),
    "oatmeal": ("/ˈəʊtmiːl/", "/ˈoʊtmiːl/"), "quinoa": ("/ˈkiːnwɑː/", "/ˈkiːnwɑː/"),
    "millet": ("/ˈmɪlɪt/", "/ˈmɪlət/"), "dumpling": ("/ˈdʌmplɪŋ/", "/ˈdʌmplɪŋ/"),
    "pizza": ("/ˈpiːtsə/", "/ˈpiːtsə/"), "burger": ("/ˈbɜːɡə/", "/ˈbɜːrɡər/"),
    "sushi": ("/ˈsuːʃi/", "/ˈsuːʃi/"), "ramen": ("/ˈrɑːmen/", "/ˈrɑːmen/"),
    "pho": ("/fɜː/", "/fɜː/"), "potato": ("/pəˈteɪtəʊ/", "/pəˈteɪtoʊ/"),
    "chip": ("/tʃɪp/", "/tʃɪp/"), "fries": ("/fraɪz/", "/fraɪz/"),
    "meat": ("/miːt/", "/miːt/"), "beef": ("/biːf/", "/biːf/"),
    "pork": ("/pɔːk/", "/pɔːrk/"), "bacon": ("/ˈbeɪkən/", "/ˈbeɪkən/"),
    "sausage": ("/ˈsɒsɪdʒ/", "/ˈsɔːsɪdʒ/"), "ham": ("/hæm/", "/hæm/"),
    "chicken": ("/ˈtʃɪkɪn/", "/ˈtʃɪkɪn/"), "turkey": ("/ˈtɜːki/", "/ˈtɜːrki/"),
    "lamb": ("/læm/", "/læm/"), "mutton": ("/ˈmʌtn/", "/ˈmʌtn/"),
    "veal": ("/viːl/", "/viːl/"), "fish": ("/fɪʃ/", "/fɪʃ/"),
    "salmon": ("/ˈsæmən/", "/ˈsæmən/"), "tuna": ("/ˈtjuːnə/", "/ˈtuːnə/"),
    "shrimp": ("/ʃrɪmp/", "/ʃrɪmp/"), "prawn": ("/prɔːn/", "/prɔːn/"),
    "lobster": ("/ˈlɒbstə/", "/ˈlɑːbstər/"), "crab": ("/kræb/", "/kræb/"),
    "oyster": ("/ˈɔɪstə/", "/ˈɔɪstər/"), "squid": ("/skwɪd/", "/skwɪd/"),
    "octopus": ("/ˈɒktəpəs/", "/ˈɑːktəpəs/"), "egg": ("/eɡ/", "/eɡ/"),
    "yolk": ("/jəʊk/", "/joʊk/"), "milk": ("/mɪlk/", "/mɪlk/"),
    "cream": ("/kriːm/", "/kriːm/"), "butter": ("/ˈbʌtə/", "/ˈbʌtər/"),
    "cheese": ("/tʃiːz/", "/tʃiːz/"), "yogurt": ("/ˈjəʊɡət/", "/ˈjoʊɡərt/"),
    "dairy": ("/ˈdeəri/", "/ˈderi/"), "tomato": ("/təˈmɑːtəʊ/", "/təˈmeɪtoʊ/"),
    "carrot": ("/ˈkærət/", "/ˈkærət/"), "onion": ("/ˈʌnjən/", "/ˈʌnjən/"),
    "garlic": ("/ˈɡɑːlɪk/", "/ˈɡɑːrlɪk/"), "ginger": ("/ˈdʒɪndʒə/", "/ˈdʒɪndʒər/"),
    "pepper": ("/ˈpepə/", "/ˈpepər/"), "cucumber": ("/ˈkjuːkʌmbə/", "/ˈkjuːkʌmbər/"),
    "lettuce": ("/ˈletɪs/", "/ˈletɪs/"), "salad": ("/ˈsæləd/", "/ˈsæləd/"),
    "spinach": ("/ˈspɪnɪdʒ/", "/ˈspɪnɪtʃ/"), "cabbage": ("/ˈkæbɪdʒ/", "/ˈkæbɪdʒ/"),
    "cauliflower": ("/ˈkɒliflaʊə/", "/ˈkɔːliflaʊər/"),
    "broccoli": ("/ˈbrɒkəli/", "/ˈbrɑːkəli/"), "celery": ("/ˈseləri/", "/ˈseləri/"),
    "mushroom": ("/ˈmʌʃruːm/", "/ˈmʌʃruːm/"), "pea": ("/piː/", "/piː/"),
    "bean": ("/biːn/", "/biːn/"), "lentil": ("/ˈlentl/", "/ˈlentl/"),
    "chickpea": ("/ˈtʃɪkpiː/", "/ˈtʃɪkpiː/"), "soybean": ("/ˈsɔɪbiːn/", "/ˈsɔɪbiːn/"),
    "tofu": ("/ˈtəʊfuː/", "/ˈtoʊfuː/"), "beet": ("/biːt/", "/biːt/"),
    "leek": ("/liːk/", "/liːk/"), "radish": ("/ˈrædɪʃ/", "/ˈrædɪʃ/"),
    "turnip": ("/ˈtɜːnɪp/", "/ˈtɜːrnɪp/"), "zucchini": ("/zuˈkiːni/", "/zuˈkiːni/"),
    "pumpkin": ("/ˈpʌmpkɪn/", "/ˈpʌmpkɪn/"), "yam": ("/jæm/", "/jæm/"),
    "okra": ("/ˈəʊkrə/", "/ˈoʊkrə/"), "olive": ("/ˈɒlɪv/", "/ˈɑːlɪv/"),
    "fruit": ("/fruːt/", "/fruːt/"), "apple": ("/ˈæpl/", "/ˈæpl/"),
    "pear": ("/peə/", "/per/"), "peach": ("/piːtʃ/", "/piːtʃ/"),
    "plum": ("/plʌm/", "/plʌm/"), "apricot": ("/ˈeɪprɪkɒt/", "/ˈæprɪkɑːt/"),
    "cherry": ("/ˈtʃeri/", "/ˈtʃeri/"), "berry": ("/ˈberi/", "/ˈberi/"),
    "strawberry": ("/ˈstrɔːbəri/", "/ˈstrɔːberi/"),
    "raspberry": ("/ˈrɑːzbəri/", "/ˈræzberi/"),
    "blueberry": ("/ˈbluːbəri/", "/ˈbluːberi/"),
    "blackberry": ("/ˈblækbəri/", "/ˈblækberi/"), "grape": ("/ɡreɪp/", "/ɡreɪp/"),
    "raisin": ("/ˈreɪzn/", "/ˈreɪzn/"), "banana": ("/bəˈnɑːnə/", "/bəˈnænə/"),
    "orange": ("/ˈɒrɪndʒ/", "/ˈɔːrɪndʒ/"), "lemon": ("/ˈlemən/", "/ˈlemən/"),
    "lime": ("/laɪm/", "/laɪm/"), "grapefruit": ("/ˈɡreɪpfruːt/", "/ˈɡreɪpfruːt/"),
    "tangerine": ("/ˌtændʒəˈriːn/", "/ˌtændʒəˈriːn/"),
    "pineapple": ("/ˈpaɪnæpl/", "/ˈpaɪnæpl/"), "mango": ("/ˈmæŋɡəʊ/", "/ˈmæŋɡoʊ/"),
    "melon": ("/ˈmelən/", "/ˈmelən/"), "watermelon": ("/ˈwɔːtəmelən/", "/ˈwɔːtərmelən/"),
    "coconut": ("/ˈkəʊkənʌt/", "/ˈkoʊkənʌt/"), "date": ("/deɪt/", "/deɪt/"),
    "fig": ("/fɪɡ/", "/fɪɡ/"), "kiwi": ("/ˈkiːwi/", "/ˈkiːwi/"),
    "peanut": ("/ˈpiːnʌt/", "/ˈpiːnʌt/"), "nut": ("/nʌt/", "/nʌt/"),
    "almond": ("/ˈɑːmənd/", "/ˈɑːmənd/"), "walnut": ("/ˈwɔːlnʌt/", "/ˈwɔːlnʌt/"),
    "hazelnut": ("/ˈheɪznʌt/", "/ˈheɪznʌt/"), "cashew": ("/ˈkæʃuː/", "/ˈkæʃuː/"),
    "pecan": ("/pɪˈkæn/", "/pɪˈkɑːn/"), "chestnut": ("/ˈtʃesnʌt/", "/ˈtʃesnʌt/"),
    "seed": ("/siːd/", "/siːd/"), "sesame": ("/ˈsesəmi/", "/ˈsesəmi/"),
    "avocado": ("/ˌævəˈkɑːdəʊ/", "/ˌævəˈkɑːdoʊ/"),
    "water": ("/ˈwɔːtə/", "/ˈwɔːtər/"), "juice": ("/dʒuːs/", "/dʒuːs/"),
    "tea": ("/tiː/", "/tiː/"), "coffee": ("/ˈkɒfi/", "/ˈkɔːfi/"),
    "soda": ("/ˈsəʊdə/", "/ˈsoʊdə/"), "cola": ("/ˈkəʊlə/", "/ˈkoʊlə/"),
    "smoothie": ("/ˈsmuːði/", "/ˈsmuːði/"), "milkshake": ("/ˈmɪlkʃeɪk/", "/ˈmɪlkʃeɪk/"),
    "lemonade": ("/ˌleməˈneɪd/", "/ˌleməˈneɪd/"), "cider": ("/ˈsaɪdə/", "/ˈsaɪdər/"),
    "beer": ("/bɪə/", "/bɪr/"), "wine": ("/waɪn/", "/waɪn/"),
    "champagne": ("/ʃæmˈpeɪn/", "/ʃæmˈpeɪn/"), "cocktail": ("/ˈkɒkteɪl/", "/ˈkɑːkteɪl/"),
    "cocoa": ("/ˈkəʊkəʊ/", "/ˈkoʊkoʊ/"), "espresso": ("/eˈspresəʊ/", "/eˈspresoʊ/"),
    "latte": ("/ˈlɑːteɪ/", "/ˈlɑːteɪ/"), "mocha": ("/ˈmɒkə/", "/ˈmoʊkə/"),
    "matcha": ("/ˈmætʃə/", "/ˈmætʃə/"), "honey": ("/ˈhʌni/", "/ˈhʌni/"),
    "jam": ("/dʒæm/", "/dʒæm/"), "jelly": ("/ˈdʒeli/", "/ˈdʒeli/"),
    "syrup": ("/ˈsɪrəp/", "/ˈsɪrəp/"), "chocolate": ("/ˈtʃɒklət/", "/ˈtʃɑːklət/"),
    "candy": ("/ˈkændi/", "/ˈkændi/"), "sweets": ("/swiːts/", "/swiːts/"),
    "cookie": ("/ˈkʊki/", "/ˈkʊki/"), "biscuit": ("/ˈbɪskɪt/", "/ˈbɪskɪt/"),
    "cake": ("/keɪk/", "/keɪk/"), "tart": ("/tɑːt/", "/tɑːrt/"),
    "pie": ("/paɪ/", "/paɪ/"), "pastry": ("/ˈpeɪstri/", "/ˈpeɪstri/"),
    "muffin": ("/ˈmʌfɪn/", "/ˈmʌfɪn/"), "donut": ("/ˈdəʊnʌt/", "/ˈdoʊnʌt/"),
    "pancake": ("/ˈpænkeɪk/", "/ˈpænkeɪk/"), "waffle": ("/ˈwɒfl/", "/ˈwɑːfl/"),
    "ice cream": ("/aɪs kriːm/", "/aɪs kriːm/"), "pudding": ("/ˈpʊdɪŋ/", "/ˈpʊdɪŋ/"),
    "dessert": ("/dɪˈzɜːt/", "/dɪˈzɜːrt/"), "cook": ("/kʊk/", "/kʊk/"),
    "bake": ("/beɪk/", "/beɪk/"), "boil": ("/bɔɪl/", "/bɔɪl/"),
    "fry": ("/fraɪ/", "/fraɪ/"), "grill": ("/ɡrɪl/", "/ɡrɪl/"),
    "roast": ("/rəʊst/", "/roʊst/"), "steam": ("/stiːm/", "/stiːm/"),
    "stir": ("/stɜː/", "/stɜːr/"), "sugar": ("/ˈʃʊɡə/", "/ˈʃʊɡər/"),
    "salt": ("/sɔːlt/", "/sɔːlt/"), "oil": ("/ɔɪl/", "/ɔɪl/"),
    "vinegar": ("/ˈvɪnɪɡə/", "/ˈvɪnɪɡər/"), "sauce": ("/sɔːs/", "/sɔːs/"),
    "flavor": ("/ˈfleɪvə/", "/ˈfleɪvər/"), "taste": ("/teɪst/", "/teɪst/"),
    "bitter": ("/ˈbɪtə/", "/ˈbɪtər/"), "sour": ("/ˈsaʊə/", "/ˈsaʊər/"),
    "spicy": ("/ˈspaɪsi/", "/ˈspaɪsi/"), "sweet": ("/swiːt/", "/swiːt/"),
    "salty": ("/ˈsɔːlti/", "/ˈsɔːlti/"), "savory": ("/ˈseɪvəri/", "/ˈseɪvəri/"),
    "greasy": ("/ˈɡriːsi/", "/ˈɡriːsi/"), "crispy": ("/ˈkrɪspi/", "/ˈkrɪspi/"),
    "crunchy": ("/ˈkrʌntʃi/", "/ˈkrʌntʃi/"), "creamy": ("/ˈkriːmi/", "/ˈkriːmi/"),
    "tender": ("/ˈtendə/", "/ˈtendər/"), "ripe": ("/raɪp/", "/raɪp/"),
    "raw": ("/rɔː/", "/rɔː/"), "fresh": ("/freʃ/", "/freʃ/"),
    "frozen": ("/ˈfrəʊzn/", "/ˈfroʊzn/"), "canned": ("/kænd/", "/kænd/"),
    "organic": ("/ɔːˈɡænɪk/", "/ɔːrˈɡænɪk/"), "gluten": ("/ˈɡluːtn/", "/ˈɡluːtn/"),
    "knead": ("/niːd/", "/niːd/"), "dough": ("/dəʊ/", "/doʊ/"),
    "batter": ("/ˈbætə/", "/ˈbætər/"), "paste": ("/peɪst/", "/peɪst/"),
    # clothing
    "clothes": ("/kləʊðz/", "/kloʊðz/"), "clothing": ("/ˈkləʊðɪŋ/", "/ˈkloʊðɪŋ/"),
    "fabric": ("/ˈfæbrɪk/", "/ˈfæbrɪk/"), "garment": ("/ˈɡɑːmənt/", "/ˈɡɑːrmənt/"),
    "wear": ("/weə/", "/wer/"), "dress": ("/dres/", "/dres/"),
    "shirt": ("/ʃɜːt/", "/ʃɜːrt/"), "blouse": ("/blaʊz/", "/blaʊs/"),
    "sweater": ("/ˈswetə/", "/ˈswetər/"), "jumper": ("/ˈdʒʌmpə/", "/ˈdʒʌmpər/"),
    "hoodie": ("/ˈhʊdi/", "/ˈhʊdi/"), "jacket": ("/ˈdʒækɪt/", "/ˈdʒækɪt/"),
    "coat": ("/kəʊt/", "/koʊt/"), "raincoat": ("/ˈreɪnkəʊt/", "/ˈreɪnkoʊt/"),
    "trench coat": ("/trentʃ kəʊt/", "/trentʃ koʊt/"),
    "parka": ("/ˈpɑːkə/", "/ˈpɑːrkə/"), "pants": ("/pænts/", "/pænts/"),
    "trousers": ("/ˈtraʊzəz/", "/ˈtraʊzərz/"), "jeans": ("/dʒiːnz/", "/dʒiːnz/"),
    "denim": ("/ˈdenɪm/", "/ˈdenɪm/"), "shorts": ("/ʃɔːts/", "/ʃɔːrts/"),
    "skirt": ("/skɜːt/", "/skɜːrt/"), "suit": ("/suːt/", "/suːt/"),
    "blazer": ("/ˈbleɪzə/", "/ˈbleɪzər/"), "tie": ("/taɪ/", "/taɪ/"),
    "belt": ("/belt/", "/belt/"), "underwear": ("/ˈʌndəweə/", "/ˈʌndərwer/"),
    "pajamas": ("/pəˈdʒɑːməz/", "/pəˈdʒæməz/"), "pyjamas": ("/pəˈdʒɑːməz/", "/pəˈdʒæməz/"),
    "sock": ("/sɒk/", "/sɑːk/"), "stocking": ("/ˈstɒkɪŋ/", "/ˈstɑːkɪŋ/"),
    "tights": ("/taɪts/", "/taɪts/"), "shoe": ("/ʃuː/", "/ʃuː/"),
    "sneaker": ("/ˈsniːkə/", "/ˈsniːkər/"), "trainer": ("/ˈtreɪnə/", "/ˈtreɪnər/"),
    "boot": ("/buːt/", "/buːt/"), "sandal": ("/ˈsændl/", "/ˈsændl/"),
    "slipper": ("/ˈslɪpə/", "/ˈslɪpər/"), "heel": ("/hiːl/", "/hiːl/"),
    "lace": ("/leɪs/", "/leɪs/"), "button": ("/ˈbʌtn/", "/ˈbʌtn/"),
    "zip": ("/zɪp/", "/zɪp/"), "zipper": ("/ˈzɪpə/", "/ˈzɪpər/"),
    "pocket": ("/ˈpɒkɪt/", "/ˈpɑːkət/"), "collar": ("/ˈkɒlə/", "/ˈkɑːlər/"),
    "cuff": ("/kʌf/", "/kʌf/"), "sleeve": ("/sliːv/", "/sliːv/"),
    "seam": ("/siːm/", "/siːm/"), "stitch": ("/stɪtʃ/", "/stɪtʃ/"),
    "hem": ("/hem/", "/hem/"), "pleat": ("/pliːt/", "/pliːt/"),
    "cotton": ("/ˈkɒtn/", "/ˈkɑːtn/"), "wool": ("/wʊl/", "/wʊl/"),
    "silk": ("/sɪlk/", "/sɪlk/"), "linen": ("/ˈlɪnɪn/", "/ˈlɪnɪn/"),
    "leather": ("/ˈleðə/", "/ˈleðər/"), "suede": ("/sweɪd/", "/sweɪd/"),
    "nylon": ("/ˈnaɪlɒn/", "/ˈnaɪlɑːn/"), "polyester": ("/ˌpɒliˈestə/", "/ˌpɑːliˈestər/"),
    "cashmere": ("/ˈkæʃmɪə/", "/ˈkæʒmɪr/"), "velvet": ("/ˈvelvɪt/", "/ˈvelvɪt/"),
    "canvas": ("/ˈkænvəs/", "/ˈkænvəs/"), "knit": ("/nɪt/", "/nɪt/"),
    "tailor": ("/ˈteɪlə/", "/ˈteɪlər/"), "fashion": ("/ˈfæʃn/", "/ˈfæʃn/"),
    "style": ("/staɪl/", "/staɪl/"), "trend": ("/trend/", "/trend/"),
    "outfit": ("/ˈaʊtfɪt/", "/ˈaʊtfɪt/"), "uniform": ("/ˈjuːnɪfɔːm/", "/ˈjuːnɪfɔːrm/"),
    "costume": ("/ˈkɒstjuːm/", "/ˈkɑːstuːm/"), "glove": ("/ɡlʌv/", "/ɡlʌv/"),
    "mitten": ("/ˈmɪtn/", "/ˈmɪtn/"), "scarf": ("/skɑːf/", "/skɑːrf/"),
    "shawl": ("/ʃɔːl/", "/ʃɔːl/"), "hat": ("/hæt/", "/hæt/"),
    "cap": ("/kæp/", "/kæp/"), "beanie": ("/ˈbiːni/", "/ˈbiːni/"),
    "beret": ("/ˈbereɪ/", "/bəˈreɪ/"), "helmet": ("/ˈhelmɪt/", "/ˈhelmɪt/"),
    "mask": ("/mɑːsk/", "/mæsk/"), "glasses": ("/ˈɡlɑːsɪz/", "/ˈɡlæsɪz/"),
    "bag": ("/bæɡ/", "/bæɡ/"), "handbag": ("/ˈhændbæɡ/", "/ˈhændbæɡ/"),
    "purse": ("/pɜːs/", "/pɜːrs/"), "wallet": ("/ˈwɒlɪt/", "/ˈwɑːlɪt/"),
    "pouch": ("/paʊtʃ/", "/paʊtʃ/"), "tote": ("/təʊt/", "/toʊt/"),
    "backpack": ("/ˈbækpæk/", "/ˈbækpæk/"), "rucksack": ("/ˈrʌksæk/", "/ˈrʌksæk/"),
    "suitcase": ("/ˈsuːtkeɪs/", "/ˈsuːtkeɪs/"), "luggage": ("/ˈlʌɡɪdʒ/", "/ˈlʌɡɪdʒ/"),
    "briefcase": ("/ˈbriːfkeɪs/", "/ˈbriːfkeɪs/"), "gown": ("/ɡaʊn/", "/ɡaʊn/"),
    "robe": ("/rəʊb/", "/roʊb/"), "kimono": ("/kɪˈməʊnəʊ/", "/kɪˈmoʊnoʊ/"),
    "apron": ("/ˈeɪprən/", "/ˈeɪprən/"), "thermal": ("/ˈθɜːml/", "/ˈθɜːrml/"),
    "waterproof": ("/ˈwɔːtəpruːf/", "/ˈwɔːtərpruːf/"),
    "wrinkle": ("/ˈrɪŋkl/", "/ˈrɪŋkl/"), "crease": ("/kriːs/", "/kriːs/"),
    "dye": ("/daɪ/", "/daɪ/"), "vintage": ("/ˈvɪntɪdʒ/", "/ˈvɪntɪdʒ/"),
    "size": ("/saɪz/", "/saɪz/"), "fit": ("/fɪt/", "/fɪt/"),
    "wardrobe": ("/ˈwɔːdrəʊb/", "/ˈwɔːrdroʊb/"), "closet": ("/ˈklɒzɪt/", "/ˈklɑːzət/"),
    "drawer": ("/drɔː/", "/drɔːr/"),
}

# 补充剩余的 packs 在下面的扩展字典里加载
DIRECT_EXTRA: Dict[str, Tuple[str, str]] = {}


def derive_us(uk: str) -> str:
    """从英式音标推导出美式音标。"""
    us = uk
    # 英式 ɜː -> 美式 ɜːr
    us = us.replace("ɜː", "ɜːr")
    us = us.replace("ɔː", "ɔːr")
    us = us.replace("əː", "ər")  # rare
    # 非重音的 ə 在 r 后 -> ər
    # "ə" 变成 'ər' 当后面是空格或结尾 & 前面是 r 辅音
    import re
    # 处理 r 元音化：在英式不发 r 的地方（元音结尾），美式发 r
    # 简化：把 CVC 结构的 ˈVːrə -> ˈVːrər
    us = re.sub(r"([ɒæɪʊʌəiːuːɔːɑːɜːeɛaɪaʊɔɪəʊeə])r([\s/])", r"\1r\2", us)
    # 简化 r 化：将 /ə/ 之前有 r 的改为 /ər/
    us = re.sub(r"r(ə)([^\w]|$)", r"r\1r\2", us)
    # 英式 ɒ -> 美式 ɑː
    us = us.replace("ɒ", "ɑː")
    # 英式 ɔ -> 美式 ɑː  (粗略)
    us = us.replace("ː", "ː")  # noop
    # 英式 /juː/ -> /uː/（tune -> tuːn) —— 通常保留，偶尔美式 /uː/
    # pass
    # 英式 eə -> 美式 er (如 care)
    us = us.replace("eə", "er")
    us = us.replace("ɪə", "ɪr")
    us = us.replace("ʊə", "ʊr")
    # 去重多余 rr
    us = re.sub(r"rr+", "r", us)
    return us


def heuristic_uk(word: str) -> str:
    """简单启发式：根据常见字母组合产生英式音标（兜底方案）。"""
    w = word.lower().strip()
    if not w:
        return "//"
    # 特殊前缀规则
    prefix_map = {
        "un": "ʌn", "dis": "dɪs", "mis": "mɪs", "pre": "priː",
        "post": "pəʊst", "sub": "sʌb", "super": "ˈsuːpə", "inter": "ˈɪntə",
        "trans": "trænz", "anti": "ˈænti", "auto": "ˈɔːtəʊ",
        "bio": "ˈbaɪəʊ", "co": "kəʊ", "counter": "ˈkaʊntə",
        "de": "deɪ", "ex": "eks", "extra": "ˈekstrə", "fore": "fɔː",
        "hyper": "ˈhaɪpə", "in": "ɪn", "im": "ɪm", "infra": "ˈɪnfrə",
        "intra": "ˈɪntrə", "macro": "ˈmækrəʊ", "micro": "ˈmaɪkrəʊ",
        "mid": "mɪd", "mini": "ˈmɪni", "mono": "ˈmɒnəʊ", "multi": "ˈmʌlti",
        "non": "nɒn", "out": "aʊt", "over": "ˈəʊvə", "poly": "ˈpɒli",
        "pro": "prəʊ", "pseudo": "ˈsjuːdəʊ", "re": "riː", "retro": "ˈretrəʊ",
        "semi": "ˈsemi", "sub": "sʌb", "super": "ˈsuːpə", "trans": "trænz",
        "ultra": "ˈʌltrə", "under": "ˈʌndə", "vice": "vaɪs",
    }
    suffix_map = {
        "ing": "ɪŋ", "ed": "ɪd", "es": "ɪz", "er": "ə", "or": "ə",
        "tion": "ʃn", "sion": "ʒn", "ment": "mənt", "ness": "nəs",
        "ful": "fl", "less": "ləs", "able": "əbl", "ible": "əbl",
        "ous": "əs", "ive": "ɪv", "al": "l", "ic": "ɪk", "ly": "li",
        "ty": "ti", "ity": "əti", "fy": "faɪ", "ize": "aɪz",
        "ise": "aɪz", "en": "ən", "ish": "ɪʃ", "ward": "wɔːd",
        "dom": "dəm", "hood": "hʊd", "ship": "ʃɪp", "ism": "ɪzəm",
        "ist": "ɪst", "age": "ɪdʒ", "ure": "jʊə", "ant": "ənt",
        "ent": "ənt", "ary": "əri", "ery": "əri", "ory": "əri",
        "ology": "ɒlədʒi", "graph": "ɡrɑːf", "logue": "lɒɡ",
        "phone": "fəʊn", "scope": "skəʊp",
    }

    # 简单的字母 -> IPA 映射
    letter_sound = {
        "a": "æ", "b": "b", "c": "k", "d": "d", "e": "e", "f": "f",
        "g": "ɡ", "h": "h", "i": "ɪ", "j": "dʒ", "k": "k", "l": "l",
        "m": "m", "n": "n", "o": "ɒ", "p": "p", "q": "kw", "r": "r",
        "s": "s", "t": "t", "u": "ʌ", "v": "v", "w": "w", "x": "ks",
        "y": "i", "z": "z",
    }

    # 特殊组合
    combo = {
        "sh": "ʃ", "ch": "tʃ", "th": "θ", "ph": "f", "gh": "",
        "wh": "w", "kn": "n", "wr": "r", "ng": "ŋ", "nk": "ŋk",
        "ck": "k", "dg": "dʒ", "tch": "tʃ", "dge": "dʒ",
        "ea": "iː", "ee": "iː", "oo": "uː", "oa": "əʊ", "ai": "eɪ",
        "ay": "eɪ", "ei": "eɪ", "ey": "eɪ", "ie": "aɪ", "oe": "əʊ",
        "ue": "uː", "eu": "juː", "au": "ɔː", "aw": "ɔː", "ow": "aʊ",
        "oi": "ɔɪ", "oy": "ɔɪ", "ough": "ɔːf",
        "igh": "aɪ", "ign": "aɪn", "ind": "aɪnd", "old": "əʊld",
        "oll": "əʊl", "ight": "aɪt",
        "our": "ɔː", "ore": "ɔː", "oor": "ɔː",
        "er": "ɜː", "ir": "ɜː", "ur": "ɜː", "ear": "ɜː", "wor": "wɜː",
        "ar": "ɑː", "or": "ɔː", "war": "wɔː",
        "are": "eə", "air": "eə", "ere": "ɪə", "eer": "ɪə",
        "ure": "jʊə", "our2": "aʊə", "eir": "eə",
        "tion": "ʃn", "sion": "ʒn", "cial": "ʃl", "tial": "ʃl",
        "ssion": "ʃn", "ge": "dʒ", "ce": "s",
        "tion2": "ʃən", "ssion2": "ʃən",
        "gg": "ɡ", "ll": "l", "mm": "m", "nn": "n", "pp": "p",
        "rr": "r", "tt": "t", "ff": "f", "ss": "s",
        "bb": "b", "dd": "d", "cc": "k",
    }

    # 粗略推导：
    # 1) 去掉连字符 & 空格 -> 分别处理每个 part
    # 2) 遍历应用 combo / letter
    # 3) 加 / / 包裹，首音节加 ˈ

    parts = [p for p in w.replace("-", " ").split() if p]
    phonetic_parts = []
    for p in parts:
        i = 0
        out = ""
        while i < len(p):
            matched = False
            # 尝试最长 combo
            for L in range(min(5, len(p) - i), 1, -1):
                sub = p[i:i + L]
                if sub in combo:
                    out += combo[sub]
                    i += L
                    matched = True
                    break
            if matched:
                continue
            ch = p[i]
            if ch in letter_sound:
                out += letter_sound[ch]
            else:
                out += ch
            i += 1
        phonetic_parts.append(out)

    # 处理后缀 / 前缀（用于每个部分）
    for idx, p in enumerate(phonetic_parts):
        for suf, snd in suffix_map.items():
            if p.endswith(snd) and len(p) > len(snd):
                if w.endswith(suf):
                    phonetic_parts[idx] = p[:-len(snd)] + snd
                    break
        for pre, snd in prefix_map.items():
            if p.startswith(snd):
                # already
                break

    result = " ".join(phonetic_parts)
    # 清理多余空白
    result = " ".join(result.split())
    # 清理空的部分
    result = result.replace("  ", " ").strip()
    if not result:
        result = w
    # 增加重音符号（放在第一个非空 part）
    if not result.startswith("ˈ") and not result.startswith("ˌ"):
        result = "ˈ" + result
    return "/" + result + "/"


def get_phonetic(word: str) -> Tuple[str, str]:
    """返回 (uk, us) 音标。"""
    key = word.lower().strip()
    if key in DIRECT:
        return DIRECT[key]
    if key in DIRECT_EXTRA:
        return DIRECT_EXTRA[key]
    uk = heuristic_uk(key)
    us = derive_us(uk)
    return (uk, us)


def register_extra(mapping: Dict[str, Tuple[str, str]]) -> None:
    """扩展直接音标表（供 pack 数据模块调用）。"""
    DIRECT_EXTRA.update(mapping)
