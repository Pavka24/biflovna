/* Předmět: Úvod do počítačových sítí
 * Každý předmět = jeden soubor v src/subjects/. Šablona: src/subjects/_sablona.js.txt
 * Otázka: [téma, otázka, správná odpověď, [3 špatné odpovědi], vysvětlení nebo null]
 */
Biflovna.subject({
  id: "upcs",
  name: "Úvod do počítačových sítí",
  short: "ÚPS",
  teacher: "Ing. Zdeněk Votruba, Ph.D.",
  note: "Přednášky 1–10 · semináře 6–10",
  color: "#1D4ED8",
  icon: "net",
  legacyStorage: "kvizSiteStats_v1",

  // g = skupina témat (filtr v Testu): 1 = přednášky 1–6, 2 = přednášky 7–10 a semináře
  groups: {1:"Přednášky 1–6", 2:"Přednášky 7–10 a semináře"},

  topics: {
  zak:{n:"Základní pojmy",                 c:"#3B82F6", g:1},
  osi:{n:"OSI, TCP/IP, TCP/UDP",           c:"#6366F1", g:1},
  pro:{n:"Aplikační protokoly",            c:"#DB2777", g:1},
  adr:{n:"Adresace MAC/IPv4/IPv6",         c:"#059669", g:1},
  msk:{n:"Maska, brána, DHCP",             c:"#D97706", g:1},
  dns:{n:"DNS a URL",                      c:"#0891B2", g:1},
  prv:{n:"Aktivní/pasivní prvky",          c:"#EA580C", g:1},
  nat:{n:"Switch, router, NAT, firewall",  c:"#DC2626", g:1},
  kab:{n:"Koax a kroucená dvoulinka",      c:"#65A30D", g:1},
  opt:{n:"Optika",                         c:"#0284C7", g:1},
  wif:{n:"Bezdrát, WiFi, FSO",             c:"#C026D3", g:1},
  blu:{n:"Bluetooth, IrDA, PowerLine",  c:"#0F766E", g:2},
  stk:{n:"Strukturovaná kabeláž",       c:"#A16207", g:2},
  iot:{n:"Internet věcí (IoT)",         c:"#16A34A", g:2},
  top:{n:"Typy sítí a topologie",       c:"#4338CA", g:2},
  wan:{n:"Připojení k Internetu",       c:"#E11D48", g:2},
  int:{n:"Internet, ping, traceroute",  c:"#0EA5E9", g:2},
  rem:{n:"Telnet, SSH, FTP",            c:"#64748B", g:2},
  mai:{n:"E-mail: SMTP, POP3, IMAP",    c:"#C2410C", g:2},
  msb:{n:"E-mail: bezpečnost",          c:"#9F1239", g:2},
  sem:{n:"Praxe ze seminářů",           c:"#1D4ED8", g:2},
},

  questions: [
// ---------- ZÁKLADNÍ POJMY (15) ----------
["zak","Co je počítačová síť?","Propojení několika uzlů (nodes), které spolu komunikují",["Jeden výkonný počítač se sdíleným diskem pro všechny uživatele","Soubor programů pro přístup na Internet","Pouze kabeláž v budově bez dalších prvků"],"Uzlům se říká také stanice (workstations)."],
["zak","Co znamená zkratka NIC?","Network Interface Card – síťová karta",["Network Internet Connection – připojení","Node Identification Code – kód uzlu","Network Integrated Controller – řadič"],null],
["zak","Funkční síť = ?","HW + komunikační protokol",["HW + operační systém","HW + DNS server","Kabely + router"],"Funkční PC = HW + OS, funkční síť = HW + komunikační protokol."],
["zak","Co NEPATŘÍ mezi tři principy přenosu dat sítí?","Šifrování všech přenášených dat",["Rozdělení dat na pakety","Jednoznačné adresy odesílatele i adresáta","Univerzální přenosový protokol"],"Tři principy: PAKETY, ADRESY, PROTOKOL."],
["zak","Proč se data při přenosu dělí na pakety?","Aby neucpávaly síť",["Aby byla automaticky šifrovaná","Aby se nemusela adresovat","Aby se nemusela potvrzovat"],null],
["zak","Co je podle přednášky LIMITUJÍCÍ faktor přenosu dat, a ne požadavek na něj?","Různorodost",["Množství přenášených dat","Univerzálnost přenosu","Rychlé doručení dat adresátovi"],"Požadavky: množství, rychlost, spolehlivost, univerzálnost. Limity: rychlost média, různorodost, množství služeb, spolehlivost a bezpečnost."],
["zak","Co je přenosový (komunikační) protokol?","Předpis (SW), podle kterého se navazuje spojení a zajišťuje přenos dat",["Fyzický kabel, který propojuje dva počítače a přenáší po něm elektrický signál","Síťová karta s MAC adresou a ovladačem pro operační systém","Adresa počítače v síti, podle které se najde cesta k němu"],"Je rozdělený do hierarchických vrstev a nezávisí na implementaci."],
["zak","Co NENÍ funkcí přenosového protokolu?","Přidělit uživateli heslo k e-mailu",["Detekovat okolní zařízení","Poznat začátek a konec paketu","Detekovat a opravit chyby"],"Funkce: detekce zařízení, atributy, začátek/konec paketu, formát paketu, detekce a oprava chyb, ukončení komunikace."],
["zak","Čím adresuje protokol IPX/SPX?","MAC adresami",["IP adresami","DNS jmény","URL adresami"],"Proto funguje jen v LAN (sítě Novell)."],
["zak","Jaký je rozdíl mezi přenosovým a aplikačním protokolem?","Přenosový přenese data sítí, aplikační je předá konkrétní aplikaci",["Aplikační přenese data sítí, přenosový je pak předá konkrétní aplikaci","Přenosový funguje jen v LAN, aplikační jen na Internetu","Žádný rozdíl, oba pojmy označují úplně totéž"],"Přenosový: IP, IPX. Aplikační: HTTP, DNS, FTP…"],
["zak","Lokální síť běží na IPX a potřebuje se připojit k Internetu. Jak se to podle přednášky běžně řeší?","Počítače provozují současně IPX i TCP/IP",["Router přeloží MAC adresy z IPX na DNS jména","IPX pakety se beze změny pošlou do Internetu","IPX se nahradí protokolem UDP na linkové vrstvě"],"Počítače a sítě mohou fungovat na několika protokolech současně."],
["zak","Jak hledá cestu k adresátovi protokol TCP/IP?","Adresuje IP adresami a trasu k cíli hledá",["Adresuje MAC adresami a trasu zná předem","Adresuje DNS jmény a trasu určí server","Adresuje čísly portů a trasu nehledá"],"IPX/SPX má cestu předem známou, proto je rychlý, ale funguje jen v LAN."],
["zak","Proč je protokol IPX/SPX rychlý?","Cesta k adresátovi je předem známá",["Data před odesláním vždy komprimuje","Pakety posílá bez adresy odesílatele","Používá jen optická přenosová média"],"Platí za to tím, že funguje jen v LAN."],
["zak","Jak je přenosový protokol vnitřně uspořádaný?","Je rozdělený do hierarchických vrstev a nezávisí na implementaci",["Je jeden nedělitelný program svázaný s konkrétním hardwarem","Je rozdělený podle výrobců síťových karet a jejich ovladačů","Je uložený v aktivních prvcích a liší se podle délky segmentu"],null],
["zak","Na kterém protokolu běží celý Internet?","TCP/IP",["IPX/SPX","SMB","NTLM"],"TCP/IP je celá „rodina protokolů“."],

// ---------- OSI / TCP/IP (18) ----------
["osi","Kolik vrstev má model OSI a kolik TCP/IP?","OSI 7, TCP/IP 4",["OSI 4, TCP/IP 7","OSI 7, TCP/IP 5","OSI 5, TCP/IP 3"],null],
["osi","Které jsou vrstvy modelu TCP/IP?","Síťové rozhraní, síťová, transportní, aplikační",["Fyzická, linková, síťová, aplikační","Fyzická, relační, prezentační, aplikační","Linková, síťová, relační, aplikační"],null],
["osi","Která vrstva OSI zajišťuje logickou (IP) adresaci a směrování?","3. síťová",["2. linková","4. transportní","1. fyzická"],null],
["osi","Která vrstva OSI zajišťuje MAC adresaci, rámce a detekci chyb (CRC)?","2. linková (datového spoje)",["3. síťová (směrování)","1. fyzická (signály)","4. transportní (segmenty a porty)"],null],
["osi","Která vrstva OSI zajišťuje spolehlivé doručení, řízení toku a porty?","4. transportní",["3. síťová","5. relační","7. aplikační"],null],
["osi","Která vrstva OSI řeší formát dat, kódování, kompresi a šifrování?","6. prezentační",["5. relační","7. aplikační","2. linková"],null],
["osi","Která vrstva OSI navazuje, řídí a ukončuje dialog mezi aplikacemi?","5. relační",["6. prezentační","4. transportní","7. aplikační"],null],
["osi","Jaká je jednotka dat na transportní vrstvě?","Segment",["Rámec","Paket","Bit"],"Transportní = segment, síťová = paket/datagram, linková = rámec, fyzická = bity."],
["osi","Kterým vrstvám TCP/IP odpovídají vrstvy OSI 5, 6 a 7?","Aplikační",["Transportní","Síťové","Síťovému rozhraní"],"OSI 1+2 = síťové rozhraní, 3 = síťová, 4 = transportní, 5–7 = aplikační."],
["osi","Na které vrstvě TCP/IP jsou Ethernet, Token Ring a FDDI?","Síťové rozhraní",["Síťová","Transportní","Aplikační"],null],
["osi","Který protokol NEPATŘÍ na síťovou vrstvu TCP/IP?","HTTP",["ARP","ICMP","IGMP"],"Síťová vrstva: IP, ARP, RARP, ICMP, IGMP, IGRP, IPSEC."],
["osi","Kde je implementována transportní vrstva TCP/IP?","Jen v koncových zařízeních",["Ve všech aktivních prvcích sítě","Jen v routerech na cestě","Jen ve switchích a hubech"],"Síťová vrstva je naopak ve všech prvcích sítě."],
["osi","Jaká služba je TCP?","Spojovaná a spolehlivá – naváže spojení, potvrzuje příjem, garantuje pořadí",["Nespojovaná a nespolehlivá – data jen vyšle bez navázání spojení a bez potvrzení","Spojovaná, ale nespolehlivá – naváže spojení, ale příjem nepotvrzuje ani nehlídá pořadí","Nespojovaná, ale hlídá pořadí – nepotvrzuje příjem, jen řadí datagramy"],null],
["osi","Co se může stát s datagramem UDP?","Může se ztratit, přehodit nebo dojít víckrát",["Nic, UDP vše garantuje","Vždy dojde právě jednou ve správném pořadí","Nemůže se ztratit, jen zpozdit"],null],
["osi","Online hra průběžně posílá polohu hráče. Proč se pro ni hodí UDP?","Počítá se se ztrátami a nevyplatí se znovu posílat staré zprávy",["Garantuje doručení všech zpráv ve správném pořadí","Před přenosem naváže spojení s každým z hráčů","Cílový uzel potvrzuje příjem každé části dat, takže nic nechybí"],"Stejně tak VoIP. UDP dále DNS a DHCP (otázka–odpověď)."],
["osi","Na jednom serveru běží web i e-mail se stejnou IP adresou. Co odliší data pro každou službu?","Číslo portu",["MAC adresa síťové karty","Maska sítě serveru","Adresa brány v síti"],"Spojení určuje IP adresa, port a transportní protokol."],
["osi","Jak posílají data TCP a UDP?","TCP po menších částech, UDP celý blok v jednom datagramu",["TCP celý blok najednou, UDP po menších částech v segmentech","Oba posílají jen po jednom bitu","Oba celý blok najednou"],null],
["osi","Který transportní protokol používá DNS?","TCP i UDP",["Jen TCP","Jen UDP","Ani jeden, jen IP"],null],

// ---------- APLIKAČNÍ PROTOKOLY (16) ----------
["pro","Který protokol dynamicky přiděluje IP adresy?","DHCP",["DNS","SNMP","NTP"],null],
["pro","Který protokol slouží k odesílání e-mailu?","SMTP",["POP3","IMAP","SNMP"],null],
["pro","Který protokol slouží ke stahování pošty z poštovního serveru?","POP3",["SMTP","FTP","NTP"],"IMAP = práce se zprávami přímo na serveru."],
["pro","Který protokol synchronizuje čas?","NTP",["SNMP","SMTP","NFS"],null],
["pro","Který protokol slouží ke správě síťových zařízení?","SNMP",["SMTP","NTP","SMB"],null],
["pro","Který protokol je zabezpečený vzdálený terminál?","SSH",["Telnet","FTP","TFTP"],"Telnet = nezabezpečený virtuální terminál."],
["pro","Který protokol slouží ke sdílení souborů a tiskáren ve Windows?","SMB",["NFS","NNTP","XMPP"],"NFS = sdílení souborů v Unixu."],
["pro","K čemu slouží NTLM?","Ověřování (autentizace) ve Windows",["Chat a zasílání krátkých zpráv","Synchronizace přesného času ve Windows","Přenos WWW stránek mezi servery"],null],
["pro","Uživatel chce nechávat e-maily na serveru a pracovat s nimi přímo tam. Který protokol to umožňuje?","IMAP",["POP3","SMTP","SNMP"],"POP3 poštu ze serveru získá, SMTP ji odesílá."],
["pro","K čemu slouží HTTP a k čemu FTP?","HTTP přenáší WWW dokumenty, FTP soubory po síti",["HTTP přenáší soubory, FTP WWW dokumenty po síti","HTTP odesílá e-maily, FTP synchronizuje čas v síti","HTTP spravuje uzly, FTP překládá jména na IP adresy"],null],
["pro","Který protokol sdílí vzdálené soubory v Unixu tak, jako by byly lokální?","NFS",["SMB","TFTP","NNTP"],"SMB sdílí soubory a tiskárny ve Windows, TFTP je jednoduchý přenos souborů."],
["pro","Který protokol rozšiřuje HTTP o práci se soubory?","WebDAV",["TFTP","NFS","SMB"],null],
["pro","Který protokol slouží k jednoduchému přenosu souborů?","TFTP",["WebDAV","SMB","NFS"],null],
["pro","Který protokol zobrazuje okna grafických programů v Unixu?","X11",["SSH","Telnet","NFS"],null],
["pro","K čemu slouží XMPP (Jabber)?","Zprávy a sledování přítomnosti",["Čtení a vkládání zpráv typu news","Správa síťových zařízení","Synchronizace přesného času"],"IRC je jednoduchý chat po Internetu."],
["pro","Který protokol slouží ke čtení a vkládání zpráv typu news?","NNTP",["IRC","XMPP","SMTP"],null],

// ---------- ADRESACE (16) ----------
["adr","Kolik bitů má MAC, IPv4 a IPv6 adresa?","48, 32, 128",["32, 48, 128","48, 64, 128","64, 32, 256"],null],
["adr","Jak se zapisuje MAC adresa?","6 dvojic hexa číslic, např. A0-48-1C-92-DB-CF",["4 oktety dekadicky, např. 192.168.0.1","8 skupin po 4 hexa číslicích","Slovní jméno, např. www.czu.cz"],null],
["adr","Jak se zapisuje IPv6 adresa?","8 skupin po 4 hexa číslicích",["4 oktety dekadicky","6 dvojic hexa číslic oddělených pomlčkou","16 oktetů dekadicky"],"Např. 2001:0718:1c01:0016:0214:22ff:fec9:0ca5"],
["adr","Kolik je přibližně IPv4 adres?","2^32 ≈ 4 × 10^9",["2^48 ≈ 2,8 × 10^14","2^128 ≈ 3 × 10^38","2^16 = 65 536"],null],
["adr","Kolik je přibližně IPv6 adres?","2^128 ≈ 3 × 10^38",["2^32 ≈ 4 × 10^9","2^48 ≈ 2,8 × 10^14","2^64 ≈ 1,8 × 10^19"],"Teoreticky ~6 × 10^23 adres na 1 m² zemského povrchu."],
["adr","Jaké je hlavní pravidlo adresace?","V jednom okamžiku nesmí být v síti dva uzly se stejnou adresou",["Každý uzel musí mít aspoň dvě různé IP adresy pro případ výpadku","Adresy se musí v síti pravidelně každou hodinu měnit","MAC a IP adresa každého uzlu musí být stejně dlouhé"],null],
["adr","Dá se MAC adresa změnit?","Teoreticky je neměnná, prakticky jde změnit",["Nikdy, je vypálená napevno a nejde ji přepsat","Mění se při každém restartu","Přiděluje ji DHCP server"],null],
["adr","K čemu se MAC adresa v TCP/IP dnes NEPOUŽÍVÁ?","Ke směrování paketů mezi sítěmi na Internetu",["K přeskoku mezi dvěma sousedními uzly","K identifikaci zařízení při přidělování IP z DHCP","K filtrování a firewallu"],"MAC: přeskok mezi sousedy, identifikace pro DHCP, filtrování/firewall, ověření připojení (WiFi)."],
["adr","Co platí o IP adresách a rozhraních?","Jedno rozhraní může mít víc IP, ale stejná IP nesmí být na víc rozhraních",["Stejná IP adresa může být současně na víc rozhraních jednoho zařízení","Každé rozhraní smí mít vždy jen jednu IP adresu, jinak v síti nastane kolize","IP adresa nemusí být v síti jednoznačná"],null],
["adr","Co NEPATŘÍ mezi nástroje proti nedostatku IPv4 adres?","DNS",["DHCP","Subnetting a CIDR","NAT a PAT"],"DHCP, subnetting/CIDR, NAT/PAT problém jen zmírňují – skutečné řešení je IPv6."],
["adr","Co platí o veřejné IP adrese?","Je dostupná z celého Internetu, větší riziko útoku, potřebuje kvalitní firewall",["Je dostupná jen z vnitřní sítě až k routeru, proto nepotřebuje firewall","Nepotřebuje žádný firewall, protože ji chrání NAT poskytovatele","Na veřejné síti se okamžitě zahodí a musí se překládat přes APIPA"],null],
["adr","Co se stane s paketem s privátní adresou odesílatele na veřejné síti?","Hned se zahodí",["Normálně se doručí","Router mu přidělí APIPA","Pošle se na všechny porty"],null],
["adr","Kam jde paket směřující ven z privátní sítě?","Na bránu (NAT)",["Na DNS server","Na všechny uzly v síti","Na DHCP server"],null],
["adr","MAC má víc kombinací než IPv4. Proč tedy potřebujeme IP adresy?","MAC adresy nejsou hierarchické, nejde podle nich hledat cestu mezi sítěmi",["Protože MAC adresy jsou na směrování v Internetu příliš krátké a mohou se opakovat","Protože MAC adresa se nedá zapsat hexadecimálně jako IP adresa","Protože MAC adresa funguje jen u bezdrátových síťových karet"],"Proto IPX/SPX (adresuje MAC) funguje jen v LAN."],
["adr","Jaký typ adresy je MAC a jaký IP?","MAC je fyzická adresa karty, IP je logická",["MAC je logická adresa, IP je fyzická adresa karty","Obě jsou fyzické adresy vypálené v kartě","Obě jsou logické adresy přidělené serverem"],null],
["adr","Kde platí privátní IP adresa?","Jen ve vnitřní síti, od Internetu ji odděluje NAT router",["V celém Internetu, před útoky zvenku ji chrání jen firewall","Jen mezi dvěma routery poskytovatele","Jen v síti bez DHCP serveru a bez brány"],null],

// ---------- MASKA, BRÁNA, DHCP (14) ----------
["msk","Kdy si zařízení přidělí APIPA adresu a jaký má rozsah?","Když nedostane IP od DHCP; 169.254.x.x",["Když se připojí k WiFi; 192.168.x.x","Při statické IP; 10.0.x.x","Když selže DNS; 127.0.x.x"],"Zařízení pak hledá DHCP dál – každé 3 minuty."],
["msk","Co funguje, když má počítač APIPA adresu?","Lokální služby, ale komunikace mimo počítač ne",["Vše včetně Internetu, jen pomaleji","Jen Internet, ale lokální služby ne","Komunikace v celé LAN i přes bránu ven do Internetu"],null],
["msk","Jaké parametry síťového připojení má každé zařízení?","IP adresa, maska, brána, adresa DHCP, adresa DNS",["IP adresa, MAC adresa, číslo portu, URL a heslo k WiFi","Jen IP adresa a MAC adresa síťové karty","Maska, URL serveru, heslo k WiFi a název sítě"],null],
["msk","Co v masce označují jedničky a co nuly?","Jedničky část sítě, nuly část počítače",["Jedničky část počítače, nuly část sítě","Jedničky bránu, nuly broadcast","Jedničky veřejné adresy, nuly privátní"],"Maska má 32 bitů jako IPv4 a určuje rozsah vnitřní sítě."],
["msk","Co musí mít všechna zařízení v jedné síti, aby spolu komunikovala?","Stejnou masku a stejné první bity IP adresy",["Stejnou MAC adresu síťové karty","Stejnou celou IP adresu i masku","Každé zařízení jinou bránu a jiný DNS server"],"Jinak nekomunikují, i když jsou fyzicky propojená."],
["msk","Co je brána (gateway)?","Adresa routeru, přes který jdou všechny požadavky mimo „domácí“ síť",["Adresa DNS serveru, který překládá jména všech uzlů v domácí síti","MAC adresa switche, přes který jdou rámce mezi porty v jedné síti","Broadcast adresa sítě, na kterou se posílají pakety všem uzlům"],"Zvykem je jednička na konci, např. 10.30.0.1."],
["msk","Co udělá každý „půjčený“ bit při subnettingu?","Zdvojnásobí počet podsítí a způlí jejich velikost",["Zdvojnásobí velikost každé podsítě v síti","Přidá vždy přesně jednu další podsíť","Nezmění počet ani velikost podsítí, změní jen zápis masky"],null],
["msk","Proč nejsou v podsíti použitelné dvě adresy?","První je adresa sítě a poslední broadcast",["Jsou trvale rezervované pro servery DNS a DHCP","Jsou rezervované pro APIPA","Patří vždy routeru a switchi"],null],
["msk","Podle čeho DHCP server identifikuje zařízení, kterému přiděluje IP?","Podle MAC adresy",["Podle DNS jména","Podle čísla portu","Podle URL"],null],
["msk","Komu DHCP přiděluje IP dynamicky a komu staticky?","Dynamicky pracovním stanicím, staticky serverům a aktivním prvkům",["Dynamicky routerům a serverům, staticky všem pracovním stanicím v síti","Všem zařízením jen staticky, ručně je zadá správce","Všem zařízením jen dynamicky, včetně serverů a routerů"],"Ruční konfigurace má být jen výjimka."],
["msk","K čemu slouží subnetting?","K rozdělení jedné sítě na několik menších podsítí",["Ke spojení několika sítí do jedné větší","K překladu privátních adres na veřejnou","K automatickému přidělování IP adres stanicím v síti"],"Patří k nástrojům, které zmírňují nedostatek IPv4 adres."],
["msk","Kolik bitů má maska sítě?","32, stejně jako IPv4 adresa",["48, stejně jako MAC adresa","128, stejně jako IPv6 adresa","16, polovinu IPv4 adresy"],null],
["msk","Jak často zařízení s APIPA adresou znovu hledá DHCP server?","Každé 3 minuty",["Každých 30 sekund","Každou hodinu","Jen po restartu"],null],
["msk","Co se stane s pakety z adres mimo vnitřní rozsah daný maskou?","Ignorují se",["Pošlou se všem uzlům","Přeloží se na APIPA","Vrátí se DNS serveru"],null],

// ---------- DNS a URL (15) ----------
["dns","Jaké tři typy adres uzlu v síti existují (kromě MAC)?","IP, DNS, URL",["IP, MAC, port","DNS, URL, NAT","IPv4, IPv6, APIPA"],null],
["dns","Proč potřebujeme DNS?","TCP/IP jména „neumí“ – v paketu jsou jen IP adresy, DNS překládá jméno na IP",["Protože bez DNS nefunguje MAC adresace mezi switchi v síti","Protože DNS server přiděluje počítačům v síti IP adresy, masku, bránu i adresu DHCP","Protože DNS šifruje veškerý provoz mezi prohlížečem a serverem"],null],
["dns","Je přístup přes DNS jméno rychlejší než přímo přes IP?","Ne, je vždy pomalejší (dotaz navíc) a může být méně spolehlivý",["Ano, je vždy rychlejší, protože DNS server si odpověď pamatuje","Je stejně rychlý, jméno se překládá až v cílovém počítači","Je rychlejší jen přes UDP, přes TCP je pomalejší než IP"],"Proto má každá oblast víc DNS serverů."],
["dns","Existuje vztah mezi čísly IP adresy a doménami?","Ne, žádný přímý vztah není",["Ano, každá doména odpovídá jednomu oktetu","Ano, první oktet určuje zemi","Ano, .cz má vždy IP začínající 193"],"193.84.45.240 = moodle.tf.czu.cz, ale čísla doménám neodpovídají."],
["dns","Čím je nebezpečné napadené DNS?","Vrací jiné adresy a posílá uživatele na podvodné stránky",["Zpomalí kabeláž na 10 Mb/s a přeruší spojení s routerem","Vymaže MAC adresy ze switchů a síť přestane fungovat","Vypne DHCP server, takže zařízení dostanou APIPA adresy"],null],
["dns","Web jde otevřít přes IP adresu, ale přes jeho doménové jméno ne. Kde je nejspíš problém?","V DNS – server je nedostupný nebo má neaktuální tabulku",["V kabeláži mezi počítačem a nejbližším switchem","V MAC adrese síťové karty uživatele","V masce sítě nastavené na cílovém serveru"],"Když funguje IP adresa, síť je v pořádku a selhává překlad jména."],
["dns","Co znamená zkratka URL?","Uniform Resource Locator",["Universal Routing Link","Unique Resource Line","Uniform Remote Login"],null],
["dns","Proč vznikla URL adresa?","Aby jeden počítač (jedna IP) mohl nabízet víc služeb",["Aby nahradila IP adresy ve všech paketech putujících sítí","Aby šifrovala hesla uživatelů při přihlašování","Aby přidělovala počítačům MAC adresy podle jména"],"Je nezbytná pro WWW – kvůli ní vznikla."],
["dns","Co umí URL navíc oproti DNS adrese?","Určit protokol (službu), jméno a heslo, port a cestu k souboru",["Nic navíc, je to jen jiný zápis stejné doménové adresy","Jen určit MAC adresu síťové karty cílového serveru","Jen zkrátit adresu a přeložit ji na IP bez DNS serveru"],null],
["dns","Jaký je správný tvar URL?","protokol://[jméno[:heslo]@]adresa_serveru[:port][cesta]",["protokol://adresa_serveru[:port]@[jméno[:heslo]][cesta]","[jméno@]protokol:adresa_serveru/port[cesta]","protokol@adresa_serveru://[cesta][:heslo][:port]"],null],
["dns","Co je v URL ftp://jan:tajne@Alpha.czu.cz:2121/index.htm číslo 2121?","Port",["Heslo","Cesta k souboru","Jméno uživatele"],"protokol://[jméno[:heslo]@]server[:port][cesta]"],
["dns","Která část adresy www.tf.czu.cz je doména nejvyšší úrovně?","cz",["www","tf","czu"],"Tvar: jméno_počítače.doména_i…doména_1 – nejvyšší je vpravo."],
["dns","Jak se uživatel může bránit podvrženým odpovědím DNS?","Používat zabezpečené DNS servery",["Vypnout na počítači DHCP a zadat IP ručně","Používat jen pásmo 5 GHz","Změnit masku své sítě"],"Například Cloudflare, Google nebo evropské DNS."],
["dns","Kdo při překladu odkazuje na DNS server dané domény?","DNS servery vyšších domén",["DHCP server místní sítě","Brána (router) cílové sítě","Switch s tabulkou MAC adres"],null],
["dns","Proč má každá oblast více DNS serverů?","Překlad jména je krok navíc a může selhat, víc serverů zvyšuje spolehlivost",["Každý DNS server umí přeložit jen jednu doménu nejvyšší úrovně, třeba jen .cz","Jeden server smí obsloužit nejvýše jednu síť s maskou /24","Každý server přiděluje jiný rozsah IP adres pro stanice"],null],

// ---------- AKTIVNÍ / PASIVNÍ PRVKY (17) ----------
["prv","Jaký je rozdíl mezi pasivním a aktivním prvkem?","Pasivní jen přenáší paket, aktivní mění jeho chování při přenosu",["Aktivní jen přenáší paket, pasivní mění jeho chování při přenosu","Pasivní pracuje na 3. vrstvě, aktivní na 1.","Pasivní prvky jsou bezdrátové, aktivní kabelové"],null],
["prv","Který prvek je PASIVNÍ?","Patch panel",["Switch (přepínač)","Router","Hub"],"Pasivní: kabely, zásuvky, konektory, patch panely, rozvaděče."],
["prv","Na které vrstvě OSI pracuje hub, switch a router?","Hub 1, switch 2, router 3",["Hub 2, switch 3, router 4","Hub 1, switch 3, router 2","Hub 2, switch 2, router 3"],null],
["prv","Proč je switch bezpečnější než hub, když jde o odposlech provozu?","Hub posílá data všemi porty, switch jen na port adresáta",["Hub data šifruje, switch je posílá nešifrovaně","Switch posílá data všemi porty, hub jen adresátovi","Hub pracuje na 3. vrstvě, switch až na 7. vrstvě"],"U switche už médium není sdílené."],
["prv","Co dělá ROUTER?","Spojuje alespoň dvě sítě a přenáší mezi nimi data",["Rozesílá přijatý signál všem portům bez ohledu na adresu","Jen zesiluje signál, aby dosáhl dál","Převádí analogový signál na digitální a zpět"],"Základní prvek konektivity a bezpečnosti."],
["prv","Jaké zpoždění způsobuje hub?","Jen 1 bit – nižší latence než switch",["Celý rámec – vyšší latence než switch","Celý paket","Žádné zpoždění, 0 bitů"],null],
["prv","Kolik segmentů lze propojit huby u 10 Mbit/s a u 100 Mbit/s sítě?","10 Mbit/s: 5 segmentů (4 huby), 100 Mbit/s: 3 segmenty (2 huby)",["10 Mbit/s: 3 segmenty, 100 Mbit/s: 5 segmentů","10 Mbit/s: 4 segmenty (3 huby), 100 Mbit/s: 2 segmenty (1 hub)","Obě sítě: 5 segmentů (4 huby) mezi dvěma stanicemi"],null],
["prv","Co umí managovatelný switch?","QoS, shaping, VLAN",["NAT a PAT","Převod signálu na světlo","Přidělovat veřejné IP"],null],
["prv","Co je „jednoruký“ router?","Router, který směruje mezi VLAN na jednom portu",["Router, který spojuje pouze dvě fyzické sítě","Router se dvěma porty pro dvě různé VLAN","Router pracující výhradně na 2. vrstvě OSI"],null],
["prv","Co dělá REPEATER?","Poškozený signál opraví, zesílí a pošle dál – prodlouží dosah",["Spojuje dvě různé sítě a vybírá cestu podle IP adresy","Překládá privátní adresy na jednu veřejnou adresu (NAT)","Filtruje provoz podle MAC a posílá rámce jen adresátovi"],"Pracuje na 1. (fyzické) vrstvě."],
["prv","Co je MODEM?","Media konvertor – převede signál z jednoho média na jiné (často analog na digitál)",["Prvek 3. vrstvy, který směruje pakety mezi různými sítěmi","Pasivní prvek pro uchycení a ochranu kabelů v rozvaděči","Server, který zařízením v síti automaticky přiděluje IP adresy z nastaveného rozsahu"],"Např. DSL modem: telefonní linka → UTP."],
["prv","Co je PowerLine (HomePlug)?","Přenos dat po rozvodech 230 V",["Přenos dat světlem","Přenos dat po optice","Napájení switche přes UTP"],"LiFi = UTP → světlo vzduchem."],
["prv","Chceš propojit dvě různé sítě, každou s vlastním rozsahem adres. Který prvek je nutný?","Router",["Hub","Switch","Repeater"],"Hub, switch a repeater pracují v rámci jedné LAN."],
["prv","Co je nejčastějším zdrojem poruch v síti?","Kabely a konektory",["Routery","DNS servery","Operační systém"],"Proto se vyplatí kvalitní projekt (strukturovaná kabeláž)."],
["prv","Co patří mezi ochranné pasivní prvky?","Rozvaděče (rack), záložní zdroje, ventilace, klimatizace",["Konektory RJ45, BNC a průchodky proti zlomu kabelu","Patch panely, zásuvky, lišty a spojky na kabely","Huby, repeatery a media konvertory v rozvaděči"],"Pomocné: spojky, rozdvojky, zásuvky, lišty, patch panely."],
["prv","Proč se vyplatí investovat do kvalitního projektu kabeláže?","Pozdější změny a opravy rozvodů jsou drahé a narušují provoz",["Aktivní prvky se v dobré kabeláži už nikdy nemusí měnit","Norma zakazuje jakékoli dodatečné úpravy hotových rozvodů","Kvalitní kabeláž nahradí firewall a chrání tak celou síť"],"Pasivní prvky určují kvalitu a životnost celé sítě."],
["prv","Jak se routuje v mobilních ad-hoc sítích?","Každý počítač si routuje sám",["Routuje jen jeden centrální router","Routuje se jen přes pevný switch","Routuje za všechny DHCP server"],null],

// ---------- SWITCH/ROUTER SLUŽBY, NAT, PAT, FIREWALL (24) ----------
["nat","Co dělá Backward Learning Algorithm?","Switch si pamatuje, na kterém portu je která MAC; neznámý cíl → chová se jako hub",["Router se z DNS dotazů svých klientů učí, kterou cestou posílat pakety do Internetu","Firewall se z historie provozu učí rozpoznat nové útoky","DHCP server si pamatuje, kterému zařízení dal jakou IP"],null],
["nat","Co řeší Spanning Tree Protocol (STP)?","Smyčky v síti – brání broadcast storm",["Překlad privátních adres na veřejné","Přidělování IP adres","Šifrování provozu"],"Switche se domluví a některé spoje nepoužívají. Nevýhoda: pomalé."],
["nat","Firma potřebuje hlubokou kontrolu obsahu a aplikací a cena nevadí. Který firewall vybere?","Firewall nové generace (NGFW)",["Firewall pro filtrování paketů","Obvodový firewall (circuit-level)","Stavový inspekční firewall"],"NGFW = firewall + IDS/IPS + kontrola aplikací; je drahý a složitý na správu."],
["nat","Co je shaping (QoS)?","Omezení rychlosti klientů",["Šifrovaný kanál přes Internet","Překlad portů na routeru","Řešení smyček ve switchích"],null],
["nat","Co je VPN?","Šifrovaný kanál přes nezabezpečené médium",["Virtuální LAN vytvořená na switchi","Překlad privátních adres na veřejnou","Omezení rychlosti připojených klientů"],null],
["nat","Co NENÍ služba routeru podle přednášky?","Backward Learning Algorithm",["NAT a PAT (překlad adres)","VPN (šifrovaný kanál)","DHCP a DNS (adresy a jména)"],"Backward Learning je služba switche (2. vrstva)."],
["nat","Co je NAT?","Více zařízení s privátní adresou používá jednu veřejnou IP",["Přidělování IP adres zařízením podle jejich MAC adres","Překlad doménových jmen na IP adresy pro všechna zařízení v síti","Řešení smyček ve switchích pomocí blokování portů"],null],
["nat","Jak router při NAT pozná, komu uvnitř patří odpověď?","Překlad si uložil do tabulky pod náhodným portem a podle něj ho najde",["Podle MAC adresy vzdáleného serveru, ze kterého odpověď do sítě přišla","Nepozná to, a proto odpověď pošle všem vnitřním počítačům","Podle DNS jména, které si uložil při odchozím dotazu"],null],
["nat","Kdo musí při NAT zahájit komunikaci?","Vnitřní síť – zvenku se na počítač uvnitř spojit nejde",["Vnější server, který chce data poslat dovnitř","Kdokoli – NAT směr navázání komunikace nijak neomezuje","DNS server, který přeloží jméno vnitřního počítače"],null],
["nat","Co je maškaráda (1:N)?","Dynamický NAT – nejčastější, domácnosti a firmy",["Konkrétní vnitřní adresa má vyhrazenou veřejnou","NAT u poskytovatele","Statický překlad portů"],"NAT 1:1 = vnitřní adresa má vyhrazenou veřejnou."],
["nat","Web server na 192.168.0.50 za NAT routerem není zvenku dostupný. Co nastavíš?","PAT: předání portu na 192.168.0.50 se statickou IP",["DHCP: serveru se při startu přidělí nová adresa","STP: na switchi se zruší smyčky v síti LAN","DNS: jméno serveru se přeloží na adresu APIPA"],"Při NAT musí komunikaci zahájit vnitřní síť; PAT zpřístupní službu zvenku."],
["nat","Co je NEVÝHODOU NAT?","Těžko se blokují konkrétní vnitřní zařízení zvenku",["Šetří veřejné IPv4 adresy, kterých je málo","Skrývá strukturu a adresy celé vnitřní sítě před útočníky zvenku","Umožní více zařízením sdílet jednu veřejnou IP"],"Další: zařízení nemají reálné spojení ven, problémy s SW, energetická náročnost."],
["nat","Na kterých vrstvách pracují NAT a PAT?","NAT na 3., PAT na 3. a 4.",["NAT na 2., PAT na 3.","Oba jen na 7.","NAT na 4., PAT na 2."],"PAT je podmnožina NAT."],
["nat","Jak se podle přednášky liší NAT a PAT v práci s portem?","U NAT router port generuje náhodně, u PAT ho musí předem nastavit správce",["U NAT port nastavuje předem správce sítě, u PAT ho router generuje náhodně","Ani jeden z nich s porty nepracuje, oba překládají jen IP adresy","Oba porty jen náhodně generují, nastavit je předem nejde"],null],
["nat","Co je firewall?","Kontrolní bod s pravidly, který řídí provoz mezi sítěmi s různou důvěryhodností",["Switch s podporou VLAN, který odděluje porty v jedné síti","Server pro DNS, který blokuje překlad podezřelých domén","Pasivní prvek v rozvaděči, který chrání datové kabely před elektromagnetickým rušením"],"Historicky pravidla: zdrojová/cílová IP a port."],
["nat","Jak funguje firewall typu filtrování paketů?","Kontroluje pakety podle IP, portů a protokolů – neanalyzuje obsah",["Sleduje stav aktivních spojení a pamatuje si relace","Analyzuje obsah paketů na aplikační úrovni a vystupuje jako prostředník","Učí se pomocí AI rozpoznat anomálie a útoky typu zero-day"],"+ jednoduchý a rychlý."],
["nat","Jak funguje proxy firewall (aplikační brána)?","Je prostředník a analyzuje obsah na aplikační úrovni – zpomaluje provoz",["Kontroluje jen IP adresy a porty, obsah paketů neřeší","Učí se detekovat anomálie pomocí AI a reaguje i na útoky typu zero-day","Hlídá jen TCP handshake a relace, obsah neanalyzuje"],"Stavový inspekční sleduje stav spojení, obvodový hlídá TCP handshake."],
["nat","Co je typické pro neuronový (AI) firewall?","Detekuje anomálie, učí se, reaguje i na zero-day; drahý, falešné poplachy",["Je nejlevnější a nejjednodušší typ, kontroluje jen IP adresy a čísla portů","Neanalyzuje obsah, hlídá jen TCP handshake a relace","Funguje jen v cloudu jako služba a nemá falešné poplachy"],"Pro střední firmu stovky tisíc až miliony Kč ročně. Doma stačí SW firewall."],
["nat","Který firewall rozhoduje o paketech podle stavu aktivních připojení?","Stavový inspekční firewall",["Firewall pro filtrování paketů","Proxy firewall (aplikační brána)","Obvodový firewall (circuit-level)"],"Bere v úvahu kontext připojení, ale je náročnější na zdroje."],
["nat","Co kontroluje obvodový firewall (circuit-level gateway)?","Legitimitu TCP handshaků a relací, obsah paketů neanalyzuje",["Obsah paketů na aplikační úrovni jako prostředník spojení","Jen IP adresy a porty každého jednotlivého paketu zvlášť","Anomálie v provozu pomocí modelu naučeného na datech"],null],
["nat","Co je nevýhodou cloudového firewallu (FWaaS)?","Závislost na konektivitě, latence a průběžné poplatky",["Vysoká jednorázová cena za vlastní hardware v rozvaděči","Složitá instalace a nízká dostupnost služby pro uživatele","Nemožnost kontrolovat provoz směřující z Internetu dovnitř"],"Výhody: nižší náklady, snadná implementace, vysoká dostupnost."],
["nat","Jak se označuje nastavení pravidel pro komunikaci přes firewall?","Bezpečnostní politika",["Routovací tabulka","Překladová tabulka","Přístupový kanál"],"Patří do ní i NAT, VPN, IDS, autentizace a správa šířky pásma."],
["nat","Která verze NAT dává konkrétní vnitřní adrese vyhrazenou veřejnou adresu?","NAT 1:1",["Maškaráda (1:N NAT)","Destination NAT","Carrier-grade NAT"],"Často ji používají menší poskytovatelé."],
["nat","Co je VLAN?","Virtuální síť vytvořená na switchi nad fyzickou sítí",["Šifrovaný kanál přes nezabezpečené přenosové médium","Bezdrátová síť několika prvků s jedním názvem a heslem","Překlad vnitřních adres sítě na jednu veřejnou adresu"],"Umí ji managovatelné switche."],

// ---------- KABELÁŽ (27) ----------
["kab","S čím roste útlum kabelu?","S frekvencí, menším průměrem kabelu a délkou",["S větším průměrem kabelu a lepší kvalitou izolace","Jen s teplotou okolí, jinak je stálý","S počtem připojených PC v segmentu sítě"],"Útlum určuje použitelnou délku kabelu."],
["kab","Jak se nazývá přeslech mezi souběžnými vodiči?","Crosstalk",["Jitter","Broadcast storm","Handshake"],null],
["kab","Jak je stavěný koaxiální kabel?","Střední vodič, plastová izolace, opletení (stínění), vnější pouzdro",["Čtyři zkroucené páry vodičů, každý pár stíněný fólií, a celkové opletení","Skleněné jádro, skleněný plášť a ochranná vrstva","Dva souběžné vodiče ve společném pouzdře bez stínění"],null],
["kab","Tenký koax: standard, max. segment a konektor?","10BASE-2, 185 m, BNC",["10BASE-5, 500 m, AUI","10BASE-2, 500 m, RJ45","10BASE-T, 100 m, BNC"],"Tlustý: 10BASE-5, 500 m, AUI. Oba 10 Mb/s, 50 Ω, sběrnice."],
["kab","Co patří na konce tenkého koaxu?","Terminátory",["Patch panely","Repeatery","RJ45 konektory"],"Potřeba: BNC, T-konektory, I-konektory (spojky), terminátory."],
["kab","Kolik párů má kroucená dvoulinka a proč jsou zkroucené?","4 páry; zkroucení potlačuje rušení a zvyšuje dosah",["2 páry; zkroucení zvyšuje ohebnost kabelu","8 párů; zkroucení zvyšuje přenosovou rychlost každého páru","4 páry; zkroucení snižuje výrobní cenu kabelu"],"Každý pár má jinou délku zkrutu."],
["kab","Co znamená, že kroucená dvoulinka je symetrické vedení?","Obě žíly jsou rovnocenné a signál je rozdíl potenciálů mezi nimi",["Jedna žíla je zem a druhá vede vlastní signál","Kabel je stejně dlouhý a stejně zapojený na obou koncích","Oba konce kabelu mají stejný konektor RJ45 a úplně stejné zapojení"],null],
["kab","K čemu se používá lanko a k čemu drát?","Lanko na ohebné kabely k PC, drát na pevné rozvody v lištách",["Lanko do lišt a zdí, drát na ohebné kabely k PC","Oba se používají jen u optických kabelů","Lanko pro koaxiální kabely, drát pro kroucenou dvoulinku UTP"],null],
["kab","Co znamená U/FTP?","Kabel nestíněný, páry stíněné fólií",["Kabel fólií, páry nestíněné","Kabel opletením, páry fólií","Nic není stíněné"],"Před lomítkem celý kabel, za lomítkem páry. U = nestíněný, F = fólie, S = opletení."],
["kab","Co znamená S/FTP?","Kabel stíněný opletením, páry fólií",["Kabel fólií, páry opletením","Nic nestíněné","Kabel fólií + opletením, páry nestíněné"],null],
["kab","Jakou rychlost a frekvenci má Cat.5e?","1 Gb/s, 100 MHz",["100 Mb/s, 100 MHz","10 Gb/s, 500 MHz","1 Gb/s, 250 MHz"],"Cat.5 = 100 Mb/s."],
["kab","Potřebuješ 10 Gb/s na 50 m s běžným RJ45 a doporučovanou kategorií. Co zvolíš?","Cat.6A",["Cat.5E","Cat.7","Cat.8"],"Cat.5E má 1 Gb/s, Cat.7 se nedoporučuje a má nestandardní konektory, Cat.8 má dosah jen 30 m."],
["kab","Jakou rychlost a max. délku mají Cat.8 a Cat.8a?","Cat.8 25 Gb/s, Cat.8a 40 Gb/s – obě jen 30 m",["Obě 40 Gb/s na plných 100 m jako Cat.6A","Cat.8 10 Gb/s, Cat.8a 15 Gb/s na 100 m","Obě 100 Gb/s, ale jen na krátkou vzdálenost 10 m"],null],
["kab","Proč je Cat.6 „slepá kolej“?","Chybí limit pro Alien Crosstalk, výkonem odpovídá Cat.5E",["Je příliš drahá na výrobu a instalaci do lišt","Má maximální délku jen 30 m jako Cat.8","Nepoužívá standardní konektor RJ45, ale nestandardní GG45"],"Alien Crosstalk = přeslech mezi sousedními kabely ve svazku a porty. 2006: Cat.6A (ISO/IEC 11801)."],
["kab","Jakou kabeláž přednáška doporučuje?","Běžně Cat.5E, pro náročné Cat.6A (případně Cat.8)",["Vždy Cat.6, protože je spolehlivější pro Gigabit než Cat.5E","Vždy Cat.7, protože má nejvyšší šířku pásma 600 MHz","Cat.3 pro domácnosti a Cat.6 pro firmy a páteřní sítě"],"Cat.6 a Cat.7 se nedoporučují. Výkon se dnes hodnotí přenosovou rychlostí, ne šířkou pásma."],
["kab","Kolik kontaktů má RJ45 a k čemu je RJ11?","RJ45 8 kontaktů; RJ11 telefon (6 kontaktů, 2 nevyužité)",["RJ45 4 kontakty; RJ11 data pro Ethernet do rychlosti 100 Mb/s","RJ45 6 kontaktů; RJ11 optika s konektorem SC","RJ45 10 kontaktů; RJ11 koaxiální kabel s BNC"],"RJ10 (4 kontakty) = sluchátko telefonu. Pro Cat.7 konektory GG45 a TERA."],
["kab","Co je křížený kabel a k čemu je?","Jeden konec T568A, druhý T568B – PC ↔ PC, switch ↔ switch",["Oba konce zapojené podle T568B – mezi PC a switchem","Kabel s BNC konektory a terminátory pro koaxiální síť","Kabel s jediným párem vodičů pro telefonní linku"],"Prohodí se zelený a oranžový pár. Přímý = oba konce stejně (B–B), PC ↔ switch."],
["kab","Pro jakou rychlost a využití je určena Cat.3?","Do 16 Mb/s, data a hlas",["Do 100 Mb/s, Fast Ethernet","Do 1 Mb/s, jen telefonní rozvody","Kolem 4 Mb/s, jen Token Ring"],null],
["kab","Jaké parametry má Cat.6A podle souhrnné tabulky?","10 Gb/s, 625 MHz, 100 m, RJ45",["1 Gb/s, 250 MHz, 100 m, RJ45","10 Gb/s, 600 MHz, 100 m, Terra","25 Gb/s, 2000 MHz, 30 m, RJ45"],"Slidy se liší: jinde se uvádí 500 MHz a 10 Gb/s jen do 55 m."],
["kab","Co je Alien Crosstalk?","Přeslech mezi sousedními kabely ve svazku a blízkými porty",["Přeslech mezi dvěma vodiči uvnitř jednoho krouceného páru","Rušení signálu rádiovými vysílači z okolí budovy a kabelu","Útlum signálu způsobený příliš malým průměrem vodičů"],"Projevuje se až při 10 Gb/s, proto vznikla Cat.6A."],
["kab","Co se podle normy ISO/IEC 11801 z roku 2006 stalo hlavním kritériem výkonnosti kabeláže?","Přenosová rychlost místo šířky pásma",["Šířka pásma místo přenosové rychlosti","Největší možná délka jednoho segmentu","Typ stínění kabelu místo typu konektoru"],null],
["kab","Jakou rychlost zvládne Cat.5 (bez E)?","100 Mb/s",["10 Mb/s","1 Gb/s","10 Gb/s"],"Cat.5E už zvládne 1 Gb/s."],
["kab","Které dvě kategorie přednáška NEDOPORUČUJE?","Cat.6 a Cat.7",["Cat.5E a Cat.6A","Cat.6A a Cat.8","Cat.5E a Cat.8"],"Doporučené jsou Cat.5E, Cat.6A a případně Cat.8."],
["kab","Jakou rychlost a frekvenci má Cat.7?","10 Gb/s, 600 MHz",["1 Gb/s, 250 MHz","25 Gb/s, 2000 MHz","15 Gb/s, 1000 MHz"],"15 Gb/s a 1000 MHz má až Cat.7a."],
["kab","Která kategorie má 15 Gb/s a 1000 MHz?","Cat.7a",["Cat.6A","Cat.7","Cat.8"],null],
["kab","Jaké konektory se používají pro Cat.7?","GG45 a TERA",["RJ45 a RJ11","BNC a AUI","SFP a RJ10"],"Nestandardní konektory jsou jeden z důvodů, proč se Cat.7 nedoporučuje."],
["kab","Jaká je maximální délka segmentu u kategorií Cat.5E až Cat.7a?","100 m",["30 m","185 m","500 m"],"Výjimkou jsou Cat.8 a Cat.8a s pouhými 30 m."],

// ---------- OPTIKA (18) ----------
["opt","Co je optické vlákno a díky čemu v něm světlo drží?","Nevodivý vlnovod; úplný odraz na rozhraní dvou prostředí",["Měděný vodič; světlo v něm drží magnetické pole kolem vodiče","Kroucený pár; světlo v něm drží stínění fólií","Rádiová anténa; světlo se odráží od ionosféry"],"Snellův zákon lomu: při malém úhlu dopadu se paprsek odrazí celý."],
["opt","Jednovidové vlákno (SMF): průměr a zdroj světla?","9/125 μm (8,5/125), laser",["50/125 μm, LED nebo VCSEL","62,5/125 μm, LED","9/125 μm, LED dioda"],"Jediný mód, minimální disperze, dlouhé dosahy, WDM."],
["opt","Mnohovidové vlákno (MMF): průměr a zdroj světla?","50/125 nebo 62,5/125 μm, LED nebo VCSEL 850 nm",["9/125 μm, výhradně laser pro dlouhé trasy","8,5/125 μm, laser a vlnový multiplex DWDM","125/250 μm, halogenová žárovka nebo výbojka"],"Levnější, kratší dosah – datacentra, kampus. 62,5/125 hlavně v USA."],
["opt","Jaký je klíčový parametr optiky a jakou má hodnotu u křemíku?","Útlum, kolem 0,2 dB/km",["Odpor, 50 Ω","Útlum, 50–100 dB/km","Frekvence, 100 MHz"],"Plastová vlákna 50–100 dB/km. Nad 1 700 nm se nepoužívají."],
["opt","Mezi dvěma městy vede trasa 40 km. Jaké vlákno a zdroj světla zvolíš?","Jednovidové (SMF) s laserem",["Mnohovidové (MMF) s LED diodou","Mnohovidové 62,5/125 μm s VCSEL","Plastové vlákno s LED diodou"],"MMF je ekonomická volba pro krátké linky, SMF má dlouhé dosahy."],
["opt","Proč se vždy pokládá víc optických vláken, než je potřeba?","Kabel (50–300 Kč/m) je levný proti pokládce a aktivním prvkům",["Protože vlákna se po pár letech přirozeně kazí","Protože to pro každou budovu přímo vyžaduje norma ISO/IEC 11801","Protože každé vlákno přenese jen jednu službu"],null],
["opt","Co umožňuje vlnový multiplex (WDM/DWDM)?","Přenos víc „barev“ (vlnových délek) jedním vláknem",["Přenos elektrického napájení zařízení po optickém vlákně","Převod světla na rádiový signál a zpět","Šifrování dat přímo ve vlákně pomocí barev"],null],
["opt","Jak se jmenují sloty pro optiku v routerech?","SFP",["RJ45","BNC","AUI"],null],
["opt","Kde roste význam optiky?","V páteřních sítích MAN a WAN",["V lokálních sítích LAN","V připojení domácích PC","V rozvodech uvnitř kanceláří"],"V LAN význam klesá kvůli bezdrátu."],
["opt","Co NENÍ výhodou optiky?","Levné konvertory",["Obrovská šířka pásma","Odolnost proti EM rušení a elektrická izolace","Bezpečnost přenosu (státní správa, banky)"],null],
["opt","Co je potřeba k přenosu po optice kromě vlákna?","Vysílač se zdrojem světla a detektor s přijímačem",["Jen konektor RJ45 a obyčejný switch v síti","Anténa s přímou viditelností a licence od ČTU","BNC konektory a terminátory na obou koncích"],null],
["opt","Co jsou „okna“ u optických vláken?","Rozsahy vlnových délek vhodné pro přenos dat",["Místa, kde se dvě vlákna navzájem spojují","Rozsahy délek kabelu mezi dvěma zesilovači","Časové úseky, kdy vysílá jen jedna stanice"],"O, E, S, C, L a U."],
["opt","Co kromě materiálové absorpce ovlivňuje útlum optického vlákna?","Materiálový rozptyl a ohyb vlákna",["Počet klientů a velikost paketů","Elektromagnetické rušení a přeslechy","Typ konektoru a stínění opletením"],null],
["opt","Proč má jednovidové vlákno delší dosah než mnohovidové?","Šíří se jediný mód, takže je modální disperze minimální",["Používá levné LED diody, které mají menší útlum signálu","Šíří se v něm mnoho módů, které se navzájem zesilují","Má větší jádro, které do sebe pojme více světla ze zdroje"],null],
["opt","Jaký útlum mají plastová optická vlákna?","50–100 dB/km",["Kolem 0,2 dB/km","1–2 dB/km","Přes 1 000 dB/km"],"Křemíková vlákna mají asi 0,2 dB/km."],
["opt","Čím se na velmi dlouhých optických trasách obnovuje signál?","Zesilovači EDFA",["Terminátory","Sloty SFP","Diodami VCSEL"],"Při 2,5 Gb/s tak jde překlenout asi 900 km."],
["opt","Kde se typicky používá mnohovidové vlákno?","Na krátké linky v datacentru a kampusu",["Na páteřní trasy mezi městy","Na podmořské kabely přes oceán","Na spoje s multiplexem DWDM"],null],
["opt","Které přenosové okno pokrývá přibližně 1530–1562 nm?","C",["O","E","U"],null],

// ---------- BEZDRÁT (20) ----------
["wif","Jaké jsou vlastnosti bezdrátových přenosů?","Postaví se rychle a na velké vzdálenosti, ale jsou méně spolehlivé a méně bezpečné",["Jsou spolehlivější i bezpečnější než kabelové rozvody, ale jejich stavba trvá déle","Dají se postavit jen na krátké vzdálenosti uvnitř budov","Vždy vyžadují licenci od ČTU a nízké investice"],null],
["wif","Jaký frekvenční rozsah má rádiová a jaký mikrovlnná komunikace?","Rádiová 30 Hz – 1 GHz, mikrovlnná 1 – ~100 GHz",["Rádiová 1–100 GHz, mikrovlnná 30 Hz – 1 GHz","Obě 2,4 GHz","Rádiová nad 100 GHz, mikrovlnná pod 1 MHz"],null],
["wif","Jak se šíří mikrovlny?","Přímočaře, směrové antény, potřeba přímé viditelnosti (retranslační stanice)",["Všesměrově a dobře procházejí budovami i dalšími překážkami","Jen po koaxiálním kabelu, vzduchem se nešíří","Odrazem od ionosféry, proto dosáhnou daleko za horizont i bez retranslačních stanic"],"Použití: WiFi, 5G, GSM, satelity. Rádio: AM/FM, vysílačky, IoT."],
["wif","Co platí o nelicencovaném pásmu (WiFi)?","Nevyžaduje povolení ČTU, je zdarma, ale kanál ti nikdo nezaručí",["Přiděluje ho ČTU a garantuje ochranu přidělené frekvence pro každý spoj","Je placené a chráněné, kanál ti operátor zaručí smlouvou","Provoz v něm schvaluje ČTU pro každý spoj zvlášť"],"Rušení omezí směrové antény (pozor na Fresnelovu zónu)."],
["wif","Proč má 2,4 GHz problém se stromy a dřevem?","Vlnu (~12,5 cm) z 95 % pohltí voda a organické látky",["Protože je vlna moc krátká (~1 mm) a rozptýlí se","Protože vlnu odráží kov a stromy obsahují železo","Protože pásmo vyžaduje licenci od ČTU pro venkovní použití"],"5 GHz: vlna ~6 cm, voda ji pohlcuje méně."],
["wif","Co platí o pásmu 6 GHz?","Nové pásmo (5,925–7,125 GHz), kanály se nepřekrývají – nezaměňovat s WiFi 6",["Je to totéž co obchodní označení WiFi 6 (802.11ax)","Používá se jen pro rozhlasové vysílání AM/FM","Je licencované a ČTU ho přiděluje jen konkrétním firmám a mobilním operátorům"],null],
["wif","Jaký standard je WiFi 6 a WiFi 7?","WiFi 6 = 802.11ax, WiFi 7 = 802.11be",["WiFi 6 = 802.11ac, WiFi 7 = 802.11ax","WiFi 6 = 802.11be, WiFi 7 = 802.11ax","WiFi 6 = 802.11n, WiFi 7 = 802.11ac"],"WiFi 5 = 802.11ac, WiFi 6E = 802.11ax + 6 GHz."],
["wif","Co přinesla WiFi 7?","Kanál 320 MHz, 4096 QAM, MLO, Multi-RU, puncturing",["Povinných 40 MHz a 256 QAM","Kanál 160 MHz, 1024 QAM, TWT, BSS coloring","Kanál 80 MHz, 256 QAM, MU-MIMO 4×4"],"Až 46 120 Mb/s, rok 2024, ~13× rychlejší než WiFi 5."],
["wif","Jaké zabezpečení a modulaci má WiFi 6?","WPA3, 1024 QAM",["WPA2, 256 QAM","WPA4, 4096 QAM","WEP, 64 QAM"],"Novinky WiFi 6: TWT, BSS coloring, beamforming."],
["wif","Co je WiFi MESH?","Víc bezdrátově propojených prvků, které se tváří jako jeden router (jedna síť, název, heslo)",["Síť bez hesla, ke které se může připojit kdokoli v dosahu signálu","Kabelová síť propojená huby do hvězdy","Licencovaný bodový spoj mezi dvěma budovami, který přiděluje ČTU a který nesdílí kanál s nikým"],"Klient se připojí na prvek s nejlepším signálem."],
["wif","Jaká je základní bezpečnostní zásada u WiFi?","Změnit výchozí nastavení zařízení",["Používat jen pásmo 5 GHz","Snížit vysílací výkon antény","Omezit počet připojených stanic"],"Připojit se může kdokoli odkudkoli."],
["wif","Co platí o licencovaném pásmu?","Přiděluje ČTU, frekvence je chráněná; až 622 Mb/s, dosah ~50 km",["Je zdarma a provozuje se bez povolení, stejně jako WiFi","Kapacita klesá s počtem klientů a s množstvím malých paketů jako u WiFi","Dosah má max. 100 m, proto se hodí jen uvnitř budov"],"Pásma 3,5 GHz a 7,5–38 GHz. Kapacitu nesnižuje počet klientů ani malé pakety."],
["wif","Co je FSO a jaký je jeho největší nepřítel?","Laser/LED vzduchem bod–bod do ~5 km; hustá mlha",["WiFi v pásmu 6 GHz; největší nepřítel je déšť","Optické vlákno v zemi; největší nepřítel je ohyb","Rádiový spoj ČTU; největší nepřítel je sníh"],"Déšť ani sníh nevadí. Řeší se rádiovou zálohou → dostupnost 99,999 %."],
["wif","Dvě budovy 1 km od sebe mají přímou viditelnost, v lokalitě bývá hustá mlha. Co zvolíš?","FSO s automatickou rádiovou zálohou",["Samotné FSO, protože mlha mu nevadí","Tenký koax 10BASE-2 mezi budovami","WiFi MESH bez přímé viditelnosti"],"Mlha je největší nepřítel FSO; s rádiovou zálohou dostupnost 99,999 %."],
["wif","Co je VLC a co LiFi?","VLC = data ve viditelném světle z LED (simplex); LiFi = LED bliká tak rychle, že to oko nevidí",["VLC je standard WiFi 7 pro domácnosti; LiFi je obchodní označení sítě 5G","VLC je typ optického vlákna; LiFi je typ koaxiálního kabelu pro rychlé sítě","Obě jsou licencovaná rádiová pásma nad 60 GHz, která ČTU přiděluje jen operátorům mobilních sítí"],"LiFi: bez EM rušení, nízká spotřeba, bezpečná komunikace."],
["wif","Jaké vlastnosti mají rádiové přenosy?","Šíří se všesměrově a prostupují budovami, ale mají malou šířku pásma",["Šíří se jen přímočaře a potřebují přímou viditelnost, mají velkou šířku pásma","Šíří se jen uvnitř budov a nejde je rušit, proto mají velkou šířku pásma","Šíří se jen v úzkém svazku a nepotřebují koordinaci přidělování frekvencí"],null],
["wif","Čím se liší pásmo 5 GHz od 2,4 GHz?","Vlna má asi 6 cm a voda ji pohlcuje daleko méně",["Vlna má asi 12,5 cm a voda ji pohlcuje z 95 %","Vlna má asi 2,8 cm a hodí se jen pro spoje bod–bod","Vlna má asi 5 cm a kanály se vůbec nepřekrývají"],null],
["wif","Co snižuje celkovou kapacitu WiFi sítě?","Velký počet stanic a množství malých paketů",["Malý počet stanic a převaha velkých paketů","Déšť a sníh na trase mezi anténami","Ochrana pásma přidělená od ČTU"],"U licencovaných spojů tyto vlivy nerozhodují."],
["wif","Co je výhodou FSO?","Nepotřebuje licenci, rychle se instaluje a kvůli úzkému svazku se těžko odposlouchává",["Nepotřebuje přímou viditelnost, projde budovami a počasí ho nijak neovlivňuje","Je chráněné licencí od ČTU, takže ho nikdo jiný v oblasti nemůže rušit","Pracuje všesměrově, takže se k jedné hlavici připojí mnoho klientů najednou"],"Přenos až do 1250 Mb/s, nevadí mu déšť ani sníh."],
["wif","Čím se WiFi 6E liší od WiFi 6?","Přidává pásmo 6 GHz, ostatní parametry zůstávají",["Přidává kanál 320 MHz a modulaci 4096 QAM","Používá jen pásmo 5 GHz a zabezpečení WPA2","Odstraňuje pásmo 2,4 GHz a zavádí WPA4"],"Obě jsou 802.11ax."],

// ======================= PŘEDNÁŠKY 7–10 =======================
// ---------- BLUETOOTH, IrDA, POWERLINE (20) ----------
["blu","V jakém pásmu pracuje Bluetooth?","2,4 GHz, stejně jako Wi-Fi",["5 GHz, stejně jako Wi-Fi 5","900 MHz, stejně jako GSM","6 GHz, stejně jako Wi-Fi 6E"],null],
["blu","Jakou metodu přenosu používá Bluetooth kvůli odolnosti proti rušení?","FHSS – rychlé přeskakování mezi frekvencemi",["OFDMA – dělení jednoho kanálu mezi více klientů","CSMA/CD – detekce kolizí na sdíleném médiu","MLO – vysílání ve více pásmech současně"],"Během jedné sekundy 1600 skoků mezi 79 frekvencemi s rozestupem 1 MHz."],
["blu","Kolikrát za sekundu přeskočí Bluetooth mezi frekvencemi a mezi kolika?","1600× mezi 79 frekvencemi",["79× mezi 1600 frekvencemi","1000× mezi 40 frekvencemi","2400× mezi 14 frekvencemi"],"Rozestup frekvencí je 1 MHz."],
["blu","Jaký dosah uvádí přednáška pro Bluetooth třídy 1 na volném prostranství?","Až 100 m",["Až 1 km","Až 300 m","Až 5 m"],"Běžná zařízení (mobily, sluchátka) zvládnou reálně asi 10–30 m."],
["blu","Co je hlavní výhodou Bluetooth proti Wi-Fi?","Nízká spotřeba energie a jednoduché párování",["Vyšší přenosová rychlost a mnohem větší dosah","Vlastní licencované pásmo bez rušení","Šifrování, které nejde nikdy vypnout"],"Proto se hodí pro hodinky, sluchátka a fitness náramky."],
["blu","V čem je naopak lepší Wi-Fi než Bluetooth?","Vyšší rychlost přenosu a větší dosah",["Nižší spotřeba a levnější čipy","Jednodušší párování bez nastavování","Odolnost díky frekvenčnímu skákání"],"Obě technologie se spíš doplňují, než aby si konkurovaly."],
["blu","Chytré hodinky mají synchronizovat data s mobilem a vydržet dlouho na baterii. Co zvolíš?","Bluetooth",["Wi-Fi 6E","PowerLine","IrDA"],"Bluetooth má nízkou spotřebu a krátký dosah tu stačí."],
["blu","Co je potřeba pro infračervený přenos (IrDA)?","Zařízení na sebe musí „vidět“ a být blízko u sebe",["Zařízení musí být spárovaná přes stejnou Wi-Fi síť","Zařízení musí být zapojená do stejného okruhu zásuvek","Zařízení musí mít přidělenou frekvenci od ČTU"],"Typicky na vzdálenost nejvýš desítek centimetrů."],
["blu","V jaké oblasti vlnových délek pracuje infračervený přenos?","760 nm až 1 mm",["380 nm až 760 nm","1 mm až 10 cm","10 nm až 380 nm"],"Infračervené záření je vlastně tepelné záření; 380–760 nm je viditelné světlo."],
["blu","Jakou rychlost má IrDA 1.1?","Až 4 Mb/s",["Až 15 kb/s","Až 75 kb/s","Až 6 Mb/s"],"IrDA 1.0 do 15 kb/s, VFIR (Very Fast Infrared) do 6 Mb/s."],
["blu","Čím se liší IrDA Control od IrDA Data?","Má větší dosah (asi 5 m), ale rychlost jen 75 kb/s",["Má menší dosah (asi 5 cm), ale rychlost až 4 Mb/s","Pracuje rádiem v pásmu 2,4 GHz místo infračerveného světla","Nepotřebuje přímou viditelnost, protože prochází zdmi"],"Používá se pro myši, klávesnice a dálkové ovladače."],
["blu","Čím byl infračervený přenos v mobilech a noteboocích nahrazen?","Bluetooth",["Wi-Fi Direct","NFC","ZigBee"],"Bluetooth je rychlejší, nevyžaduje natočení přístrojů a má větší dosah, ale musí se párovat."],
["blu","Jak funguje PowerLine?","Data se přenáší po stávajících elektrických rozvodech v budově",["Data se přenáší po telefonní lince souběžně s hlasovými hovory","Data se přenáší infračerveným světlem mezi zásuvkami","Data se přenáší po kabelové televizi do kabelového modemu"],"Adaptér se zasune do zásuvky a k PC nebo routeru vede UTP kabel."],
["blu","Jaká je podmínka, aby se PowerLine adaptéry spolu spojily?","Zásuvky musí být propojené, byt nesmí být rozdělen na několik fází",["Adaptéry musí být v jedné místnosti a nejvýš 10 m od sebe","Adaptéry musí na sebe vidět bez překážek a stát u okna","Každá zásuvka v bytě musí mít vlastní jistič a samostatné uzemnění"],null],
["blu","Co je nevýhodou PowerLine proti běžné metalické síti?","Nižší přenosová rychlost a funguje jen v rámci budovy",["Dlouhá doba realizace a nutnost sekat drážky do zdí","Nutnost licence od ČTU a pravidelné měsíční platby","Vysoká spotřeba energie a nutnost přímé viditelnosti"],"Výhodou je naopak rychlá realizace a mobilita."],
["blu","Které dvě rodiny PowerLine dnes dávají smysl pro byt nebo dům?","HomePlug AV2 a G.hn",["HomePlug 1.0 a IrDA","G3-PLC a PRIME","IEEE 1901.2 a Sigfox"],"G3-PLC, PRIME a IEEE 1901.2 se používají spíš v energetice (smart metering)."],
["blu","Co platí při nákupu PowerLine adaptérů?","Brát adaptéry stejné rodiny, nekombinovat HomePlug AV2 a G.hn",["Brát adaptéry od různých výrobců, aby se signály doplnily","Kombinovat AV2 a G.hn, protože se jejich rychlosti sčítají","Vybírat podle počtu antén, protože vysílají i Wi-Fi signálem"],"Proto výrobci uvádějí standard přímo v názvu produktu."],
["blu","K čemu je HomePlug Green PHY?","Pro chytré měřáky, spotřebiče a dobíjení aut s nízkou spotřebou",["Pro gigabitové domácí sítě a streamování videa ve 4K","Pro širokopásmové připojení celých domácností a firem k Internetu","Pro propojení dvou budov po vysokonapěťovém vedení"],"Je to podmnožina HomePlug AV s o 78 % nižší spotřebou energie."],
["blu","Jakou rychlost uvádí přednáška pro HomePlug AV2?","Až v řádu Gbit/s",["Až 14 Mbit/s","Až 200 Mbit/s","Až v řádu Tbit/s"],"HomePlug 1.0 až 14 Mbit/s, HomePlug AV až 200 Mbit/s."],
["blu","Kdy je PowerLine dobrá alternativa k Wi-Fi?","Když je Wi-Fi v části bytu slabá a nechceš tahat nový kabel",["Když potřebuješ propojit dvě budovy vzdálené několik kilometrů","Když zařízení musí běžet měsíce na jednu malou baterii","Když chceš co nejvyšší rychlost bez ohledu na cenu a délku"],"Využije rozvody, které už v domě jsou, a má stabilní připojení s nízkou latencí."],

// ---------- STRUKTUROVANÁ KABELÁŽ (17) ----------
["stk","Co je strukturovaná kabeláž?","Univerzální a standardizovaný rozvod sítě LAN pro všechny uzly",["Rozvod, ve kterém vede každý kabel přímo ze stanice k serveru","Rozvod sítě LAN postavený výhradně z optických vláken","Kabeláž položená jen tam, kde je zrovna potřeba stanice"],"Podporuje přenos digitálních i analogových signálů."],
["stk","Jakou minimální životnost má mít strukturovaná kabeláž?","Alespoň 8 let",["Alespoň 2 roky","Alespoň 25 let","Alespoň 1 rok"],"Myslí se technická i morální životnost."],
["stk","Proč se ve strukturované kabeláži instalují přípojné body i tam, kde zatím nejsou potřeba?","Aby kabeláž stačila i na budoucí potřeby firmy",["Protože norma vyžaduje zásuvku v každém metru zdi","Aby se snížil útlum signálu na horizontálním kabelu","Aby se kabeláž nemusela certifikovaně měřit"],"Přípojné body jsou univerzální, takže jde rychle měnit jejich použití."],
["stk","Co NEPATŘÍ mezi povinné části strukturované kabeláže?","Bezdrátové přístupové body",["Propojovací (patch) panely","Dokumentace a certifikované měření","Telekomunikační zásuvky"],"Patří sem i horizontální a vertikální rozvody, patch kabely, rozvaděče (rack) a chráničky."],
["stk","Jaké kabely strukturovaná kabeláž používá?","Kroucené dvoulinky se čtyřmi páry a optické kabely",["Tenký koax a kroucené dvoulinky se dvěma páry","Silové kabely s modulací PowerLine a koaxiální kabely","Ploché telefonní kabely a kabely USB pro periferie"],null],
["stk","Jaká je maximální fyzická délka kanálu ve strukturované kabeláži?","100 m",["90 m","20 m","185 m"],"Kanál = pevný horizontální kabel (max. 90 m) + propojovací kabely."],
["stk","Jak dlouhý smí být pevný horizontální kabel?","Max. 90 m",["Max. 100 m","Max. 20 m","Max. 5 m"],"Zbytek do 100 m kanálu připadá na propojovací kabely."],
["stk","Jak dlouhé smí být propojovací (patch) kabely?","Max. 5 m",["Max. 20 m","Max. 90 m","Max. 10 m"],"Výjimka: na pracovišti u zásuvky pro více uživatelů až 20 m."],
["stk","Která mezinárodní norma definuje požadavky na strukturovanou kabeláž?","ISO/IEC 11801",["IEEE 802.11","ČSN EN 50174","IEEE 802.3af"],"ČSN EN 50173 definuje funkční prvky, ČSN EN 50174 postupy instalace."],
["stk","Co definuje norma ČSN EN 50174?","Postupy při instalaci kabelových datových rozvodů",["Funkční prvky univerzální kabeláže","Kategorie kroucené dvoulinky od Cat.5 až po Cat.8","Rychlosti a pásma bezdrátových sítí"],"Například odstupy od silového vedení a křížení kabelů."],
["stk","Co definuje norma ČSN EN 50173?","Funkční prvky univerzální kabeláže",["Postupy při instalaci datových rozvodů","Minimální odstupy datových a silových kabelů","Zabezpečení bezdrátových sítí v budovách"],"Rozvodnu areálu (CD), budovy (BD), patra (FD), konsolidační bod (CP) a zásuvku (TO)."],
["stk","Jak jde za sebou řetězec prvků podle ČSN EN 50173?","Rozvodna areálu → budovy → patra → konsolidační bod → zásuvka",["Zásuvka → patro → konsolidační bod → budova → areál","Rozvodna budovy → areálu → zásuvka → patro → koncové zařízení","Konsolidační bod → areál → budova → zásuvka → patro"],"CD → BD → FD → CP → TO, od zásuvky pak kabel ke koncovému zařízení."],
["stk","Pod jakým úhlem se mají křížit datový a silový kabel?","90°",["45°","30°","60°"],"Křížení v pravém úhlu nejméně přenáší rušení ze silového vedení."],
["stk","Jakou minimální vzdálenost má mít datový kabel v otevřeném žlabu od zářivek a stabilizátorů?","130 mm",["30 mm","200 mm","50 mm"],"Datové kabely se obecně nevedou u zdrojů rušení (motory, zářivky, silové vodiče)."],
["stk","Kdy podle ČSN EN 50174 není nutné oddělit stíněný datový kabel od silového?","Když je kratší než 35 m",["Když je kratší než 90 m","Když je delší než 100 m","Když vede jen v jednom patře"],"Nad 35 m se odděluje celá délka kromě posledních 15 m u zásuvky."],
["stk","Kdy podle tabulky ČSN EN 50174-2 není potřeba žádný odstup od silového kabelu?","Stíněný napájecí i stíněný datový kabel",["Nestíněný napájecí i nestíněný datový kabel","Nestíněný napájecí a stíněný datový kabel","Stíněný napájecí a nestíněný datový kabel"],"Čím víc stínění, tím menší odstup."],
["stk","Jaký odstup potřebuje nestíněný napájecí a nestíněný datový kabel bez děliče?","200 mm",["50 mm","20 mm","0 mm"],"S hliníkovým děličem 100 mm, s ocelovým 50 mm."],
["stk","Co platí podle závěru přednášky o strukturované kabeláži?","Je dražší, ale má nižší poruchovost a lépe se modernizuje",["Je levnější, ale má vyšší poruchovost než klasická","Je stejně drahá jako klasická kabeláž a má i stejnou poruchovost","Je dražší a hůř se modernizuje než klasická kabeláž"],"Ne vždy ji ale opravdu potřebujeme a ne vše, co se tak prodává, opravdu strukturované je."],

// ---------- INTERNET VĚCÍ – IoT (16) ----------
["iot","Jaký je hlavní cíl IoT podle přednášky?","Řízení bez zásahu člověka",["Rychlejší prohlížení webu","Nahrazení sítí LAN mobilní sítí","Ukládání dat jen přímo v zařízení"],"Méně chyb, rychlejší reakce, optimalizace řízení."],
["iot","Jaká je základní struktura IoT?","Věci → lokální brána → cloud",["Klient → server → databáze","Senzor → router → tiskárna","Věci → switch → DNS server"],null],
["iot","Co dělá v IoT lokální brána?","Shromáždí data z věcí a předá je do cloudu",["Ukládá „velká data“ v datovém centru","Snímá teplotu a vlhkost v místnosti","Přiděluje všem věcem v síti veřejné IP adresy"],"Obsahuje základní logiku a dává konektivitu do sítě vyšší úrovně."],
["iot","Kde v IoT vznikají „velká data“?","V cloudu, který spojuje data z mnoha lokálních sítí",["Přímo ve věcech, které měří teplotu, vlhkost a polohu","V lokální bráně, která obsluhuje jeden dům či byt","V paměti chytrých hodinek nebo jiných nositelných zařízení"],"Věci samy generují „malá data“."],
["iot","Co znamená zkratka LPWAN?","Low-Power Wide-Area Network – málo energie, velký dosah",["Local Private WAN – privátní síť jedné firmy","Long-Path Wireless Access Node – přístupový bod","Low-Profile Wired Access Network – úsporná kabeláž pro IoT"],"Patří sem například LoRaWAN a Sigfox."],
["iot","Která technologie patří mezi LPWAN?","LoRaWAN",["Wi-Fi 7","IrDA","FDDI"],"Další je Sigfox."],
["iot","Co je MQTT?","Jednoduchý a nenáročný protokol nad TCP/IP",["Bezdrátová síť firmy Microchip s dosahem 50 m","Úzkopásmová technologie v pásmech GSM a LTE","Standard IEEE 802.15.4 pro senzorové sítě"],null],
["iot","Na jakém standardu stojí ZigBee?","IEEE 802.15.4",["IEEE 802.11ax","IEEE 802.3","IEEE 802.1Q"],"PAN na malé vzdálenosti do 75 m, používá se v průmyslu a senzorových sítích."],
["iot","Co je NarrowBand IoT?","Úzkopásmová LPWA technologie v pásmech GSM a LTE",["Domácí automatizace se stovkami výrobců","Infračervený přenos pro dálkové ovladače","Protokol pro přenos souborů mezi senzory a cloudem"],"Byla vyvinutá speciálně pro internet věcí."],
["iot","K čemu se typicky používá Z-Wave?","Domácí automatizace",["Páteřní sítě operátorů","Satelitní připojení","Přenos videa ve 4K"],"Má stovky výrobců."],
["iot","Co je Sigfox?","Technologie pro nízkopříkonová zařízení, která posílají málo dat",["Protokol pro přenos e-mailů mezi poštovními servery domén","Standard pro gigabitové sítě po stávajících elektrických rozvodech","Šifrovaný terminálový přístup ke vzdáleným zařízením"],"Například elektroměry a čidla prostředí."],
["iot","Jaký dosah má MiWi od firmy Microchip?","20 – 50 m",["2 – 5 km","Až 100 m","Až 10 cm"],null],
["iot","Čím se Bluetooth Smart liší od klasického Bluetooth?","Má nízkou spotřebu",["Má větší dosah","Pracuje v pásmu 6 GHz","Nepotřebuje párování"],"„Osobní prostor“: zdravotnictví, fitness, bezpečnost a zábava."],
["iot","Který pojem se často spojuje s IoT?","Industry 4.0",["Token Ring","Ethernet II","Mobilní síť 2G"],"Dále Mobility 4.0."],
["iot","Senzor v poli má posílat pár bajtů denně a vydržet roky na baterii. Která technologie se hodí?","Sigfox nebo LoRaWAN",["Wi-Fi 6E nebo Wi-Fi 7","Optické vlákno","HomePlug AV2"],"LPWAN = málo energie a velký dosah, ale málo dat."],
["iot","Proč přednáška označuje IoT za „vágní pojem“?","Má různé definice a jeho význam se vyvíjí",["Je to obchodní značka jedné firmy, ne odborný pojem","Popisuje jen jednu konkrétní technologii, a to ZigBee","Označuje jen sítě, které nejsou připojené k Internetu"],"Nemusí jít ani o Internet, ani o fyzické věci. Hlavní výzvou je bezpečnost a soukromí."],

// ---------- TYPY SÍTÍ, TOPOLOGIE, ARCHITEKTURA (21) ----------
["top","Jak velké území pokrývá síť MAN?","Město, zhruba do 75 km",["Stovky metrů v jedné budově","Centimetry až několik metrů","Celý svět bez omezení dosahu"],"LAN stovky metrů, WAN bez omezení, PAN centimetry až metry."],
["top","Která síť má dosah řádově centimetry až několik metrů?","PAN",["LAN","MAN","CAN"],"Personal Area Network: USB, Bluetooth, IrDA, FireWire."],
["top","Které technologie patří k síti PAN?","USB, Bluetooth, IrDA, FireWire",["Ethernet a Wi-Fi","Ethernet, Wi-Fi a Token Ring (IBM)","ATM, X.25, MobileFi"],"LAN: Ethernet, Wi-Fi. MAN: ATM, FDDI, SMDS, WiMAX. WAN: ATM, X.25, MobileFi."],
["top","Které technologie uvádí přednáška pro síť MAN?","ATM, FDDI, SMDS, WiMAX",["USB, Bluetooth, IrDA","Ethernet a Wi-Fi","X.25 a MobileFi"],null],
["top","Co označuje zkratka VPN?","Virtuální privátní síť – nesouvisí s velikostí sítě",["Síť o velikosti mezi LAN a MAN","Síť, která pokrývá celý kampus jedné univerzity","Osobní síť s dosahem do několika metrů kolem uživatele"],"Stejně tak VLAN; kampus je CAN."],
["top","Jaké vlastnosti má LAN podle přednášky?","Lokálnost, homogennost, přívětivost a bezpečnost",["Neomezený dosah, různorodost zařízení a nízká bezpečnost","Pokrytí celého města, pronajaté okruhy a vysoká cena","Dosah několika centimetrů, nízká spotřeba a párování"],"Přináší sdílení dat a prostředků, spolehlivost, ochranu dat a komunikaci."],
["top","Jaký je rozdíl mezi fyzickou a logickou topologií?","Fyzická = jak jsou zařízení propojena, logická = jak spolu komunikují",["Fyzická = jak spolu komunikují, logická = jak jsou propojena","Fyzická platí jen pro sítě LAN, logická platí naopak jen pro sítě WAN","Fyzická popisuje kabeláž, logická jen bezdrátové sítě Wi-Fi"],"Nad jednou fyzickou topologií běží často více logických."],
["top","Co vytváří logickou topologii nezávislou na fyzických vodičích?","VLAN, VPN, STP nebo routing",["Patch panely a racky","Koaxiální kabel a T-konektory","Zásuvky RJ45 a chráničky"],null],
["top","Co je typické pro sběrnicovou topologii?","Při přerušení vedení přestane fungovat celá větev",["Při poruše kabelu vypadne jen jedna stanice","Každá stanice má vlastní samostatný kabel k rozbočovači","Data obíhají dokola od stanice ke stanici"],"Výhodou je menší spotřeba kabelu a snadná realizace."],
["top","S jakým kabelem se používala sběrnicová topologie?","Koaxiální kabel",["Kroucená dvoulinka","Optické vlákno","Telefonní kabel"],"Stanice se připojovaly T BNC konektory, na koncích byly terminátory."],
["top","Jaká je výhoda hvězdicové topologie?","Porucha kabelu odpojí jen jednu stanici a závada se snadno najde",["Spotřebuje ze všech topologií nejméně kabelu a nepotřebuje aktivní prvky","Zpráva oběhne celý kruh, takže se ověří její neporušenost","Při poruše rozbočovače dál fungují všechny stanice"],"Používá se s kroucenou dvoulinkou."],
["top","Jaká je nevýhoda hvězdicové topologie?","Mohutnější kabelový svazek a nutné aktivní prvky",["Porucha jednoho kabelu shodí celou síť","Nutnost terminátorů na obou koncích vedení","Zprávy musí obíhat dokola přes všechny ostatní stanice"],"Vyšší je i pořizovací cena."],
["top","Co vznikne, když se do hvězdy místo stanic zapojují další rozbočovače?","Stromová topologie",["Kruhová topologie","Sběrnicová topologie","Topologie typu Token Ring"],null],
["top","Proč hub ve hvězdicové síti snižuje propustnost?","Zpráva se šíří po celé síti a vzniká kolizní síť",["Hub zprávy šifruje a tím celou komunikaci zpomaluje","Hub posílá data jen jednou za sekundu","Hub zahazuje každý druhý rámec"],"Switch nebo router posílají data jen tam, kam patří."],
["top","Jak putují zprávy v kruhové topologii (Token Ring)?","Postupně od stanice ke stanici po kruhu",["Současně ke všem stanicím přes rozbočovač","Přímo k cíli přes nejkratší trasu routeru","Po společné sběrnici s terminátory na koncích"],"Výhodou je možnost ověřit neporušenost zprávy po oběhu kruhu."],
["top","K čemu slouží v kruhové topologii jednotka MAU?","Přemosťuje vypnuté nebo odpojené stanice",["Překládá privátní IP adresy na veřejné","Ukončuje koaxiální kabel na konci sběrnice","Přiděluje stanicím adresy z DHCP serveru"],"Síť s MAU pak spíš připomíná hvězdu."],
["top","Jakou rychlost a topologii má FDDI?","100 Mb/s, dvojitý protisměrný kruh",["10 Mb/s, jednoduchá sběrnice","1 Gb/s, hvězda s rozbočovačem","100 Mb/s, jednoduchý kruh bez zálohy"],"Když selže primární kruh, data poběží sekundárním v opačném směru."],
["top","Jaké médium a jakou délku má síť FDDI?","Optické vlákno, celkem max. 100 km",["Koaxiální kabel, celkem max. 185 m","Kroucená dvoulinka, celkem max. 100 m","Optické vlákno, bez omezení délky"],"Zhruba každé 2 km je potřeba opakovač, síť unese až 500 počítačů."],
["top","Od kolika stanic už podle přednášky nemá smysl uvažovat o jiné než serverové síti?","Zhruba od 15",["Zhruba od 5","Zhruba od 50","Zhruba od 100"],null],
["top","Co platí o síti peer-to-peer (bez serveru)?","Je náročnější na HW stanic, každá je „tak trochu“ server",["Umožňuje globální bezpečnostní politiku až na úroveň uživatele","Snese větší zatížení než síť se serverem","Hodí se nejvíc pro sítě nad 15 stanic"],"Je odolnější (nemá jediný bod selhání), ale hůř se spravuje a zabezpečuje."],
["top","Co je výhodou sítě klient-server?","Centrální správa a lepší zabezpečení",["Nemá jediný bod selhání, výpadek ničemu nevadí","Nepotřebuje žádný výkonnější počítač","Každá stanice zároveň sdílí prostředky"],"Nevýhodou je server jako jediný bod selhání."],

// ---------- PŘIPOJENÍ K INTERNETU – WAN (18) ----------
["wan","Co je největší nevýhoda vytáčeného připojení přes telefonní linku?","Není to trvalé spojení a rychlost je max. 56 kb/s",["Je to trvalé spojení, ale jen pro jednu stanici","Potřebuje vlastní optické vlákno k poskytovateli","Funguje jen v dosahu satelitu KA-SAT"],"Dokud se nepřipojí, není z vnější sítě dostupný."],
["wan","Jakou rychlost má ISDN?","64 kb/s (128 kb/s se dvěma kanály)",["56 kb/s jen v jednom kanálu","2 Mb/s v obou směrech","Až 20 Mb/s směrem ke koncovému uživateli"],"Je to plně digitální telefonní linka – lze volat a zároveň být na Internetu."],
["wan","Kolik zařízení lze připojit k ISDN přípojce a kolik smí komunikovat současně?","Až 8 zařízení, současně nejvýše 2",["Až 2 zařízení, současně jen 1","Až 16 zařízení, současně nejvýše 8","Neomezeně zařízení, současně všechna"],null],
["wan","Co je typické pro ADSL?","Data tečou k uživateli rychleji než od něj (asymetrie)",["Rychlost je v obou směrech vždy přesně stejná (symetrie)","Od uživatele do sítě teče rychleji než směrem k němu","Rychlost vůbec nezávisí na vzdálenosti od ústředny"],"Je to technologie pro ty, kdo víc „konzumují“, ne pro poskytovatele služeb."],
["wan","Jak ovlivňuje vzdálenost od ústředny rychlost ADSL a VDSL?","Čím dál od ústředny, tím nižší kvalita i rychlost",["Čím dál od ústředny, tím vyšší rychlost","Vzdálenost nehraje u DSL žádnou roli","Rychlost klesá až při vzdálenosti od ústředny nad 50 km"],"Balíček „až 20 Mbit/s“ může přes 3 km od ústředny dát jen kolem 5 Mbit/s."],
["wan","Za jaké podmínky dá VDSL2 až 100 Mbit/s v obou směrech?","Při délce vedení do 300 m",["Při délce vedení do 3 km","Při délce vedení do 30 km","Jen po optickém vláknu"],"VDSL2 využívá pásmo až 30 MHz; s délkou vedení rychlost klesá."],
["wan","Na čem běží VDSL?","Na stávajícím telefonním vedení bez nových kabelů",["Na nově položeném optickém vláknu až do bytu","Na kabelové televizi přes koaxiální kabel","Na elektrických rozvodech 230 V, které už v budově jsou"],null],
["wan","Co je DSL bonding?","Sloučení kapacity více DSL linek do jednoho přenosu",["Rozdělení jedné linky mezi více zákazníků","Záloha DSL linky přes mobilní síť","Šifrování DSL linky mezi modemem zákazníka a ústřednou"],null],
["wan","Proč DSL bonding dvou linek nedá přesně dvojnásobnou rychlost?","Agregace má režii (overhead) až 5 %",["Druhá linka se používá jen jako záloha","Rychlost se dělí rovným dílem mezi oba směry","Každá linka musí být od jiného operátora"],null],
["wan","Jakou maximální rychlost uvádí přednáška pro LTE?","Až 225 Mb/s",["Až 236 kb/s","Až 42 Mb/s","Až 20 Gb/s"],"2G 236 kb/s, 3G 42 Mb/s, LTE 225 Mb/s, 5G prakticky 600 Mb/s."],
["wan","Která mobilní technologie je v ČR nově vypnutá?","3G",["2G","LTE","5G"],"2G je dostupné prakticky všude, kde je signál GSM."],
["wan","Jakou rychlost má 5G podle přednášky?","Prakticky až 600 Mb/s, teoreticky až 20 Gb/s",["Prakticky až 42 Mb/s, teoreticky až 225 Mb/s","Prakticky až 236 kb/s, teoreticky až 2 Mb/s","Prakticky až 20 Gb/s, teoreticky až 300 Gb/s"],"6G se zatím testuje, očekává se až 300 Gb/s."],
["wan","Co je potřeba pro připojení přes kabelovou televizi?","Síťová karta a kabelový modem",["ADSL modem a telefonní linka","Parabola a satelitní modem","PowerLine adaptér v zásuvce"],"Je to rychlé a levné; problém bývá dostupnost a spolehlivost."],
["wan","Které připojení je podle přednášky jedno z nejspolehlivějších pro střední a větší sítě?","Pevný (pronajatý) datový okruh",["Vytáčené připojení přes modem","Mobilní připojení přes GPRS","Satelitní připojení přes KA-SAT"],"Odpovídá tomu i cena: zhruba 10 000 až 50 000 Kč měsíčně."],
["wan","Kdy se vyplatí připojení optickým vláknem?","Když je reálný požadovaný tok vyšší než stovky Mb/s",["Když stačí připojit jeden notebook na cestách","Když firma potřebuje připojení jen pár hodin měsíčně","Když v lokalitě není žádná kabelová infrastruktura"],"Nejlépe vlastním kabelem přímo k poskytovateli."],
["wan","Proč se satelitní připojení hodí i pro sítě rozptýlené na velké ploše?","Jeden vysílač na satelitu pokryje neomezeně přijímačů",["Satelit nemá žádné zpoždění, takže odezva je nejnižší","Satelitní signál prochází budovami lépe než Wi-Fi","Satelitní připojení nepotřebuje u uživatele žádné zařízení"],"Oblast dosahu bývá velká jako kontinent."],
["wan","Co doporučuje přednáška firmě, která je na připojení „životně“ závislá?","Mít alespoň dva různé způsoby připojení",["Mít jednu co nejrychlejší optickou linku","Používat jen satelitní připojení","Připojit se výhradně přes mobilní síť"],"A volit řešení, které půjde později rozšířit."],
["wan","Rodinný dům je 5 km od ústředny a má jen starou telefonní linku. Co z toho nabídne nejlepší rychlost?","Satelitní připojení (např. Starlink)",["ADSL – rychlost nezávisí na vzdálenosti","Vytáčené připojení přes modem 56 kb/s","ISDN se dvěma kanály po 64 kb/s"],"Nad 4 km od ústředny už DSL moc nedá; Starlink se u rodinných domů prosazuje."],

// ---------- INTERNET, PING, TRACEROUTE (12) ----------
["int","Co je Internet?","„Síť sítí“ propojená po celém světě protokolem TCP/IP",["Jedna velká fyzická síť, kterou spravuje jedna firma","Jen jiný, starší název pro celou rodinu protokolů TCP/IP","Celosvětová síť, která smí běžet jen po optických vláknech"],"Zaměňovat pojmy počítačová síť, TCP/IP a Internet je začátečnická chyba."],
["int","Jaká je jediná funkční podmínka provozu Internetu?","Jedinečná IP adresa každého počítače",["Stejný operační systém na všech počítačích","Stejné přenosové médium ve všech sítích","Jeden centrální server, který řídí provoz"],"Díky TCP/IP je Internet nezávislý na HW, SW i přenosovém médiu."],
["int","Čím je lokální síť připojená do Internetu?","Branou (gateway)",["Opakovačem (repeaterem)","Terminátorem","Patch panelem"],"Sítě LAN a MAN jsou spojené páteřním rozvodem."],
["int","Které tvrzení o Internetu je správné?","Není to jedna homogenní síť s jedinou službou",["Je to jedna fyzická síť spravovaná jednou firmou","Funguje jen na jednom typu přenosového média","Má jedinou službu, kterou je web (WWW)"],"Služby jsou různé aplikační protokoly nad TCP/IP."],
["int","Proč se o TCP/IP mluví v množném čísle?","Je to celá rodina protokolů, ne jen dva protokoly",["Protože existují dvě nekompatibilní verze IPv4 a IPv6","Protože každý operátor používá vlastní variantu","Protože TCP a IP fungují vždy na stejné vrstvě"],"Anglicky „TCP/IP protocol suite“."],
["int","Co podle přednášky způsobilo „krizi Internetu“ v době rychlého růstu uživatelů?","Nedostatek IP adres",["Nedostatek optických kabelů","Pomalé modemy 56 kb/s","Zastavení vývoje TCP/IP"],"Zmírňují ho NAT, DHCP a CIDR, řešením je IPv6."],
["int","Co dělá ping?","Pošle krátký rámec a změří, zda a za jak dlouho uzel odpoví",["Vypíše postupně všechny routery na trase až k cílovému uzlu","Přeloží doménové jméno na IP adresu pomocí DNS serveru","Otevře textový terminál na vzdáleném serveru přes port 23"],"Používá se i k rozhodování, přes který uzel vést další přenos."],
["int","Co dělá traceroute?","Otestuje všechny uzly na trase od výchozího až k cílovému",["Otestuje jen cílový uzel a změří jeho odezvu","Zjistí MAC adresu cílového uzlu v síti LAN","Změří rychlost stahování souborů z cílového serveru v síti"],"Jde vlastně o ping postupně na všechny uzly trasy."],
["int","Ping na server neodpovídá. Čím zjistíš, kde na trase je problém?","Traceroute",["Telnet","FTP","Ping s delším paketem"],"Ukáže, jestli je problém u tebe, v LAN, v připojení, u providera, nebo dál."],
["int","Proč traceroute často skončí na hranici lokální sítě?","Správci blokují odpovědi routerů kvůli zneužívání útočníky",["Traceroute funguje jen uvnitř jedné LAN, ven nic nevidí","Routery za hranicí sítě LAN nemají přidělené IP adresy","Traceroute umí jen tři skoky a potom se vždy zastaví"],null],
["int","Jakou citlivou informaci může traceroute prozradit?","Strukturu sítě firmy, ve které útočník najde slabé místo",["Hesla uživatelů, která se po síti přenáší v otevřené podobě","Obsah e-mailů uložených na poštovním serveru","Privátní klíče certifikátů pro HTTPS"],"Proto ho mnoho správců na svých routerech blokuje."],
["int","Proč přednáška označuje služby jako Telnet nebo FTP za potenciálně nebezpečné?","Ohrožují server i klienta, často jdou po síti nešifrovaně",["Zpomalují připojení všech ostatních uživatelů v síti","Fungují jen se zastaralými operačními systémy","Vyžadují veřejnou IP adresu na každém klientovi i na serveru"],null],

// ---------- TELNET, SSH, FTP (19) ----------
["rem","Jaký port používá Telnet?","TCP 23",["TCP 22","TCP 21","TCP 25"],null],
["rem","Jaký port používá SSH?","TCP 22",["TCP 23","TCP 20","TCP 443"],null],
["rem","Proč se Telnet nepovažuje za bezpečný?","Jméno i heslo putují po síti nešifrovaně",["Funguje jen v lokální síti bez routeru","Neumožňuje přihlášení jménem a heslem","Přenáší obraz plochy bez komprese"],"Bezpečnou náhradou je SSH."],
["rem","Čím se Telnet liší od vzdálené plochy?","Je to jen textový terminál, žádná grafická plocha",["Přenáší celou grafickou plochu serveru včetně myši","Slouží jen ke kopírování souborů mezi počítači","Funguje jen mezi dvěma počítači s Windows"],"Klient je jen terminál, server se ovládá jako z jeho konzole."],
["rem","Jaké tři oblasti bezpečné komunikace pokrývá SSH?","Autentizaci obou stran, šifrování a integritu dat",["Kompresi dat, zálohování a obnovu spojení","Přidělování IP adres, DNS a směrování","Antivirovou kontrolu, filtrování spamu a firewall"],null],
["rem","Kterou službu SSH NENAHRAZUJE?","SMTP – odesílání pošty",["Telnet – práci na vzdáleném počítači","RLogin – přihlášení na vzdálený počítač","RSH – spouštění vzdálených příkazů"],"SSH umí navíc tunelování, přesměrování portů a přenos souborů (SFTP, SCP)."],
["rem","Jak se jmenuje serverová část SSH, která přijímá spojení?","SSH démon (sshd)",["PuTTY","SSH agent (ssh-agent)","MTA"],"Rozhoduje, zda spojení přijme, jaké ověření chce a na kterém portu naslouchá."],
["rem","Co je PuTTY?","SSH klient pro Windows",["SSH démon pro Linux","Poštovní klient","FTP server pro Windows"],null],
["rem","Čím se přes SSH bezpečně přenáší soubory?","SFTP nebo SCP",["TFTP nebo FTP","SMB nebo NFS","POP3 nebo IMAP"],null],
["rem","Na jakých portech pracuje FTP a k čemu slouží?","21 řízení a příkazy, 20 přenos dat",["20 řízení a příkazy, 21 přenos dat","22 řízení a příkazy, 23 přenos dat","21 pro upload, 20 pro download"],null],
["rem","Co FTP na rozdíl od Telnetu a SSH neumí?","Zadávat příkazy OS a spouštět programy na serveru",["Kopírovat soubory na vzdálený server","Stahovat soubory ze vzdáleného serveru","Pracovat mezi počítači s různými operačními systémy"],"Umí jen přenos souborů."],
["rem","Proč FTP při dlouhém přenosu přes firewall někdy hlásí chybu?","Řídicí port je při přenosu nečinný a firewall spojení přeruší",["Datový port je šifrovaný a firewall ho nerozpozná","FTP posílá data přes UDP, které firewall zahazuje","Firewall automaticky blokuje všechny přenášené soubory nad 4 GB"],"Data se přitom mohou přenést úspěšně."],
["rem","Kdo navazuje datové spojení v aktivním režimu FTP?","Server, klient naslouchá",["Klient, server naslouchá","Firewall, oba naslouchají","Router, který dělá NAT"],"Problém nastane, když je klient za NAT."],
["rem","Proč se klient za NAT připojuje k FTP v pasivním režimu?","Datové spojení pak navazuje klient, takže NAT nevadí",["V pasivním režimu se data přenáší šifrovaně","Pasivní režim nepotřebuje řídicí port 21","Pasivní režim jde přes UDP, které NAT vůbec nepřekládá"],"Server klientovi pošle svou IP adresu a port, na kterém naslouchá."],
["rem","Co je nevýhodou FTP?","Hesla i soubory jdou po síti jako běžný text",["Neumí přenášet binární soubory","Funguje jen mezi stejnými operačními systémy","Neumí přenést víc souborů v jednom spojení"],"Navíc používá víc spojení a pomalu reaguje na mnoho malých souborů."],
["rem","Proč FTP není vhodné na stahování velkého množství malých souborů?","Má dlouhou dobu odezvy",["Nepodporuje malé soubory","Komprimuje každý soubor zvlášť","Malé soubory blokuje firewall"],null],
["rem","Co je SFTP?","Šifrovaný přenos souborů přes SSH",["Zrychlená verze FTP bez šifrování","FTP přes UDP pro malé soubory","Jednoduchý přenos bez přihlášení"],"Jednoduchý přenos bez přihlášení je TFTP."],
["rem","Potřebuješ spravovat vzdálený server přes nezabezpečenou síť. Co použiješ?","SSH",["Telnet","FTP","TFTP"],"SSH šifruje celé spojení včetně hesla."],
["rem","Chceš nahrát soubory na server a nechceš posílat heslo nešifrovaně. Co zvolíš?","SFTP",["FTP","Telnet","TFTP"],null],

// ---------- E-MAIL: SMTP, POP3, IMAP (21) ----------
["mai","Kterým protokolem se e-mail odesílá z klienta na server a mezi servery?","SMTP",["POP3","IMAP","HTTP"],"Čtení ze serveru pak řeší POP3 nebo IMAP."],
["mai","Kterými protokoly se čte pošta ze serveru?","POP3 nebo IMAP",["SMTP nebo MTA","FTP nebo SFTP","DNS nebo MX"],"Velké firmy často používají komerční řešení, např. Microsoft Exchange."],
["mai","Jak poštovní server (MTA) zjistí, kam má e-mail doručit?","Z domény za zavináčem a jejího MX záznamu v DNS",["Z IP adresy, kterou odesílatel uvede v těle zprávy","Z MAC adresy poštovního serveru","Z předmětu zprávy a jména adresáta"],null],
["mai","Co obsahuje MX záznam v DNS?","Poštovní server, který přijímá poštu pro doménu",["IP adresu webového serveru domény","Veřejný klíč pro podpis zpráv (DKIM)","Seznam serverů, které smí za doménu odesílat poštu"],"Seznam povolených odesílacích serverů je v SPF záznamu."],
["mai","Co je „tlustý“ a co „tenký“ e-mailový klient?","Tlustý = program (Thunderbird, Outlook), tenký = webové rozhraní",["Tlustý = webové rozhraní, tenký = program nainstalovaný v počítači","Tlustý = poštovní server, tenký = poštovní aplikace v mobilu","Tlustý = klient s IMAP, tenký = klient s protokolem POP3"],null],
["mai","Jaký port má POP3 bez šifrování a se šifrováním?","110 a 995",["143 a 993","25 a 465","110 a 587"],null],
["mai","Jaký port má IMAP bez šifrování a se šifrováním?","143 a 993",["110 a 995","25 a 587","143 a 465"],null],
["mai","Které porty patří SMTP?","25, 587 a 465 (šifrovaný)",["110 a 995 (šifrovaný)","143 a 993 (šifrovaný)","110, 143 a 993 (šifrovaný)"],"Přednáška doporučuje používat jen tyto well-known porty."],
["mai","Jak se POP3 chová ke zprávám na serveru?","Stáhne je do klienta, i ty nechtěné",["Nechá je na serveru a stahuje jen záhlaví","Synchronizuje stav zpráv mezi více klienty","Umožní prohledávat schránku přímo na serveru"],"Ze serveru je pak obvykle smaže (příkaz DELE)."],
["mai","Čím musí začínat každá odpověď POP3 serveru?","+OK nebo -ERR",["200 nebo 500","ACK nebo NAK","HELO nebo EHLO"],"Příkazy mají 3 nebo 4 znaky a nerozlišují velká a malá písmena."],
["mai","Co dělá v POP3 příkaz RETR?","Stáhne zprávu ze serveru",["Smaže zprávu na serveru","Vypíše počet a velikost zpráv","Ukončí spojení se serverem"],"DELE maže, STAT a LIST vypisují, QUIT končí."],
["mai","Co je APOP?","Přihlášení k POP3 s heslem chráněným hashem MD5",["Šifrování celé POP3 komunikace přes SSL nebo TLS","Rozšíření IMAP o práci se složkami","Webové rozhraní pro čtení pošty"],"Celou komunikaci POP3 jde šifrovat přes SSL/TLS."],
["mai","Jaký je hlavní rozdíl IMAP proti POP3?","Zprávy zůstávají na serveru, stahuje se jen potřebné",["Zprávy se stáhnou do počítače a na serveru se smažou","IMAP slouží k odesílání pošty, POP3 jen k jejímu příjmu","IMAP na rozdíl od POP3 neumí šifrované přihlášení"],"Při otevření složky se stáhnou jen záhlaví, obsah až při čtení."],
["mai","Kolik klientů se může připojit k jedné schránce současně?","IMAP více klientů, POP3 jen jeden",["POP3 více klientů, IMAP jen jeden","U obou jen jeden klient","U obou neomezeně klientů"],null],
["mai","Proč se u IMAP stav zprávy (přečtená, odpovězená) ukáže ve všech zařízeních?","Příznaky jsou uložené na serveru",["Klienti si je posílají e-mailem","Synchronizuje je SMTP server","Ukládají se do MX záznamu v DNS"],"U POP3 se stav mezi dvěma klienty synchronizovat nedá."],
["mai","Jak IMAP šetří linku u zpráv s velkou přílohou?","Stáhne jednotlivé MIME části zvlášť, třeba jen text",["Přílohy automaticky komprimuje na desetinu velikosti","Přílohy posílá přes FTP místo e-mailu","Přílohy větší než 1 MB rovnou zahodí"],null],
["mai","Co je nevýhodou IMAP proti POP3?","Je složitější a hledání ve velké schránce zatíží server",["Neumí pracovat se složkami na serveru","Nedovolí připojení ke schránce z více zařízení najednou","Musí vždy stáhnout celou zprávu i s přílohami"],"Vyžaduje také trvalé (on-line) připojení."],
["mai","Používáš poštu na notebooku, mobilu i ve škole a chceš všude vidět stejné složky. Co nastavíš?","IMAP",["POP3","SMTP","APOP"],null],
["mai","Co musí být nastaveno v tlustém klientovi, aby fungovalo odesílání i příjem?","SMTP server a k tomu POP3 nebo IMAP server",["Jen SMTP server, příjem jde přes něj také","Jen POP3 server, odesílání jde přes něj také","Jen webová adresa freemailu a heslo"],"SMTP se pro odesílání používá vždy, ať příjem jde přes POP3, nebo IMAP."],
["mai","Jaká je rozumná velikost jednoho e-mailu?","Řádově jednotky MB",["Řádově jednotky GB","Řádově stovky MB","Velikost není nijak omezená"],"Teoreticky je délka neomezená, ale servery mají limity; velké soubory raději přes cloud."],
["mai","Proč přednáška nedoporučuje webový přístup k poště přes veřejnou Wi-Fi?","Na nezabezpečené síti může někdo odchytit heslo i obsah",["Webové rozhraní na veřejné síti nepodporuje přílohy","Na veřejné Wi-Fi vůbec nefunguje protokol SMTP ani POP3","Webmail nejde otevřít v mobilním prohlížeči na cizí síti"],"Nejčastější průniky do systémů vedou právě přes poštu; vždy kontroluj https://."],

// ---------- E-MAIL: BEZPEČNOST A ETIKA (16) ----------
["msb","Co je phishing?","Podvod, který se vydává za důvěryhodný zdroj a láká hesla",["Nevyžádaná hromadná reklama rozesílaná lidem bez souhlasu","Škodlivý program, který poškodí zařízení nebo systém","Bludná zpráva, která žádá o další rozeslání co nejvíce lidem"],"Cílem jsou citlivé údaje: hesla, čísla karet, přihlašovací údaje."],
["msb","Co je SPAM?","Nevyžádaná hromadná zpráva rozesílaná bez souhlasu adresátů",["Falešná zpráva, která láká hesla a čísla platebních karet","Škodlivý software, který poškodí zařízení nebo ukradne data","Ověřovací záznam domény odesílatele uložený v DNS"],"Rozesílání je levné, proto ho je tolik."],
["msb","Co je hoax?","Poplašná nebo bludná zpráva, která žádá o další rozeslání",["Zpráva s vyžádanou reklamou od obchodu","Digitální podpis zprávy v hlavičce e-mailu","Zpráva, kterou technicky nejde přeposlat dalším adresátům"],"Někdy se mu říká řetězový e-mail."],
["msb","Proč je hoax škodlivý, i když vypadá neškodně?","Šíří adresy příjemců a může radit nebezpečné kroky",["Vždy obsahuje v příloze virus, který se sám spustí","Smaže poštovní schránku každému, kdo ho otevře","Zablokuje odesílateli SMTP server i webmail"],"Navíc obtěžuje, zatěžuje linky a servery a odesílateli bere důvěryhodnost."],
["msb","Kamarád ti pošle: „Smaž soubor jbdmgr.exe, je to virus, pošli to všem.“ Co to je?","Hoax – falešný poplach",["Phishing – krádež hesla","DMARC report o útoku","Oprávněné bezpečnostní varování"],"Hoax může poradit i nebezpečný zásah do systému."],
["msb","Co ověřuje SPF?","Zda odesílající server smí posílat poštu za doménu",["Zda obsah zprávy nebyl po odeslání nikým změněn","Zda příjemce zprávu opravdu otevřel a přečetl","Zda příloha zprávy neobsahuje virus nebo jiný malware"],"Seznam povolených serverů je v DNS záznamu typu TXT (v=spf1)."],
["msb","Proti čemu SPF NECHRÁNÍ?","Proti změně obsahu zprávy",["Proti podvržené adrese odesílatele","Proti poště z nepovolených serverů","Proti spoofingu domény odesílatele"],"Obsah chrání DKIM digitálním podpisem."],
["msb","Co ověřuje DKIM?","Podpis – zpráva nebyla změněna a pochází z domény",["Seznam serverů, které smí posílat poštu za doménu","Politiku, co dělat se zprávou, která neprojde","Platnost poštovní adresy příjemce zprávy"],"Veřejný klíč pro ověření je uložený v DNS domény odesílatele."],
["msb","Čím se u DKIM zpráva podepisuje a čím se ověřuje?","Podepisuje se privátním klíčem, ověřuje veřejným klíčem z DNS",["Podepisuje se veřejným klíčem, ověřuje se privátním klíčem z DNS","Podepisuje se heslem schránky, ověřuje se SMTP serverem","Podepisuje se MX záznamem, ověřuje se TXT záznamem"],"Podpis se uloží do hlavičky e-mailu."],
["msb","Co přidává DMARC ke SPF a DKIM?","Politiku (co s neověřenou zprávou) a reporty o zneužití",["Šifrování celé zprávy během přenosu mezi poštovními servery","Digitální podpis těla zprávy a příloh","Seznam povolených odesílacích serverů"],"Doména tak sleduje pokusy o zneužití a zvyšuje doručitelnost."],
["msb","Co kontroluje DMARC jako „alignment“?","Shodu domény v hlavičce From s doménou z SPF/DKIM",["Shodu IP adresy odesílatele s MX záznamem jeho domény","Shodu předmětu zprávy s jejím obsahem","Shodu velikosti zprávy s limitem serveru"],null],
["msb","Který ochranný mechanismus potřebuje ke svému fungování SPF i DKIM?","DMARC",["MX","APOP","STARTTLS"],"DMARC na nich staví a přidává politiku a reporting."],
["msb","Kam se ukládají záznamy SPF, DKIM a DMARC?","Do DNS jako záznamy typu TXT",["Do hlavičky každé zprávy jako příloha","Do poštovního klienta příjemce","Do MX záznamu poštovního serveru"],"Samotný DKIM podpis je v hlavičce e-mailu, veřejný klíč v DNS."],
["msb","Kdy použiješ BCC (skrytou kopii)?","U hromadné zprávy, aby příjemci neviděli adresy ostatních",["Když chceš, aby všichni příjemci viděli, kdo zprávu dostal","Když píšeš hlavnímu příjemci, který má odpovědět","Když chceš, aby se zpráva po přečtení smazala"],"To: hlavní příjemci, CC: kopie pro informaci."],
["msb","Co platí podle zásad e-mailové etiky?","Reagovat v přiměřené době, obvykle do 24–48 hodin",["Psát celý text VELKÝMI PÍSMENY, aby byl dobře vidět","Přeposílat zprávy dál i bez souhlasu odesílatele","Velké přílohy posílat přímo v e-mailu, ne přes cloud"],"Velké písmo působí agresivně, velké soubory patří do cloudu."],
["msb","Proč je dobré nezveřejňovat e-mailovou adresu na webu?","Spammeři adresy z webu sbírají",["Adresa pak přestane fungovat přes IMAP","Adresu pak nejde podepisovat přes DKIM","Zveřejněná adresa zpomalí server SMTP"],null],

// ---------- PRAXE ZE SEMINÁŘŮ (20) ----------
["sem","Co dělá AP v režimu Access Point?","Z kabelového připojení udělá bezdrátovou síť (SSID a heslo)",["Připojí se k cizí Wi-Fi a předá ji do kabelu jednomu zařízení","Přijme signál existující Wi-Fi, zesílí ho a vyšle dál","Propojí dvě LAN sítě mezi sebou bezdrátovým mostem"],"Funguje jako media konvertor drát → bezdrát."],
["sem","Co dělá AP v režimu Client?","Připojí se k Wi-Fi a předá ji kabelem jednomu zařízení",["Vytvoří novou Wi-Fi síť z kabelového připojení routeru","Přijme signál existující Wi-Fi, zesílí ho a vyšle dál","Vytvoří víc Wi-Fi sítí s různým zabezpečením a VLAN"],"Hodí se pro zařízení bez Wi-Fi karty, třeba herní konzoli."],
["sem","Kdy použiješ režim Bridge with AP místo režimu Client?","Když za AP bude celá další část LAN, ne jen jedno zařízení",["Když chceš jen zesílit signál stávající Wi-Fi sítě v celém domě","Když potřebuješ víc SSID s různými VLAN","Když chceš z kabelu udělat úplně první Wi-Fi síť"],"Propojí dvě LAN bezdrátovým mostem a může vytvořit i nový přístupový bod."],
["sem","Co dělá režim Repeater (Range Extender)?","Přijme signál stávající Wi-Fi, zesílí ho a vyšle dál",["Vytvoří z kabelu novou Wi-Fi s jiným SSID a heslem","Připojí jedno kabelové zařízení k existující Wi-Fi","Rozdělí jednu Wi-Fi na víc sítí s různými VLAN"],"SSID a heslo obvykle zůstávají stejné jako u původní sítě."],
["sem","K čemu je režim Multi-SSID?","Víc Wi-Fi sítí s různými SSID a zabezpečením (např. VLAN)",["Zesílení signálu jedné Wi-Fi do dalšího patra domu","Připojení jedné herní konzole k Wi-Fi přes kabel","Propojení dvou budov mezi sebou jedním bezdrátovým mostem"],"Typicky oddělená firemní síť a síť pro hosty."],
["sem","Proč se na AP vypíná DHCP server, když už ho v síti má router?","Dva DHCP servery v jedné síti by si odporovaly",["AP se zapnutým DHCP nejde přepnout do režimu AP","Zapnutý DHCP na AP zpomalí Wi-Fi na polovinu","Bez vypnutého DHCP se AP nedá nastavit přes web"],"Klienti by dostávali adresy, bránu a DNS ze dvou různých zdrojů."],
["sem","Nový AP má výchozí adresu v jiném rozsahu než tvoje PC. Jak se k němu poprvé připojíš?","Ručně dáš PC statickou IP ze stejného rozsahu jako AP",["Necháš PC získat adresu z DHCP serveru routeru","Nastavíš PC úplně stejnou IP adresu, jakou má AP","Zadáš do prohlížeče MAC adresu AP místo jeho IP adresy"],"Po nastavení AP vrátíš PC zpět na automatickou konfiguraci."],
["sem","Jaké zabezpečení Wi-Fi zvolíš na AP v semináři (TP-Link)?","WPA/WPA2-Personal",["WEP","Bez zabezpečení","WPA2-Enterprise bez RADIUS serveru"],"WEP je zastaralý a s 802.11n ho výrobce nedoporučuje; Enterprise potřebuje RADIUS server."],
["sem","Co je Quick Set ve WinBoxu (Mikrotik)?","Úvodní stránka pro rychlé nastavení připojení, LAN, DHCP a Wi-Fi",["Příkazová řádka pro skripty a hromadné operace","Živé grafy vytížení jednotlivých rozhraní a procesoru routeru","Správa uživatelských účtů, jejich oprávnění a záloh konfigurace"],"Nabízí šablony Home AP, CPE, P2P Bridge nebo Router."],
["sem","Kde v RouterOS najdeš DHCP server, IP adresy a firewall?","V nabídce IP",["V nabídce Interfaces","V nabídce System","V nabídce Wireless"],"System obsahuje uživatele, hodiny, zálohy a Reset Configuration."],
["sem","Kde v Mikrotiku nastavíš DNS server, který DHCP rozdává klientům?","IP → DHCP Server → Networks",["IP → Addresses → Interfaces","System → Identity → DNS","Interfaces → Bridge → Ports"],"U sítě se vyplní brána (Gateway) a DNS Servers."],
["sem","Jedno PC má od DHCP dostávat pořád stejnou adresu. Co v Mikrotiku uděláš?","V Leases dáš u jeho záznamu Make Static",["Vypneš DHCP server pro celou vnitřní síť","Zmenšíš rozsah DHCP na jedinou volnou adresu","Změníš MAC adresu vnitřního portu routeru"],"Statický lease se váže na MAC adresu PC; adresu pak můžeš přepsat."],
["sem","Jak si na PC ve Windows vyžádáš novou adresu z DHCP?","ipconfig /renew",["ping /renew","tracert /dhcp","ipconfig /flushdns"],"ipconfig /flushdns jen vyprázdní DNS cache."],
["sem","Web server ve vnitřní síti běží na portu 80, zvenku má být dostupný na portu 8888. Co nastavíš?","Port mapping: venkovní port 8888 → IP serveru, port 80",["Statický DHCP lease s portem 8888 pro server","Statickou trasu z venkovní sítě rovnou na port 80 serveru","Druhý DHCP server ve venkovní síti učebny"],"Router přeloží i číslo portu, takže zvenku může být jiné než na serveru (PAT)."],
["sem","Proč se v řetězci lavic (seminář 8) nastavuje IP kamera až nakonec?","Nemá smysl, dokud všem sítím před ní nefunguje Internet",["Kamera potřebuje nejdřív přidělit veřejnou IP adresu od ISP","Kamera by jinak zahltila DHCP servery všech lavic","Kamera se po nastavení routerů sama resetuje"],"Každá lavice dostává konektivitu ze sítě před sebou."],
["sem","Proč musí mít každý router v řetězci jiný vnitřní rozsah než síť před ním?","Stejný rozsah na WAN i LAN straně by rozbil směrování",["Jinak by nefungovalo Wi-Fi zabezpečení WPA2","Každý router smí mít jen jednu veřejnou IP adresu","DHCP server neumí přidělit stejný rozsah adres dvakrát"],"Router musí poznat, která adresa je venku a která uvnitř."],
["sem","Které standardy zajišťují plynulý roaming mezi uzly Mesh?","802.11k/v/r",["802.11ax/be","802.1Q","802.15.4"],"Klient přejde mezi uzly bez výpadku, třeba při videohovoru."],
["sem","Co je beamforming?","Směrování Wi-Fi signálu přímo k připojenému zařízení",["Rozdělení kanálu mezi víc klientů současně","Vysílání a příjem dat ve více pásmech zároveň (2,4/5/6 GHz)","Skrytí názvu sítě (SSID) před okolím"],"OFDMA dělí kanál mezi klienty, MLO vysílá ve více pásmech."],
["sem","K čemu slouží VLAN (IEEE 802.1Q) v moderní domácí nebo firemní síti?","K oddělení částí sítě, třeba IoT zařízení od počítačů",["K zesílení Wi-Fi signálu do dalších místností","K šifrování hesel uživatelů v celé síti","K přidělování veřejných IP adres zařízením"],null],
["sem","Co je filtrování MAC adres na AP?","Připojit se smí jen zařízení s povolenými MAC adresami",["AP skryje svou vlastní MAC adresu před připojenými klienty","AP přidělí klientům nové MAC adresy z DHCP","AP zašifruje MAC adresy ve všech rámcích"],"Samo nestačí (MAC jde podvrhnout), kombinuje se s WPA2/WPA3."],
],

  learn: `
    <div class="lc" id="L-zak"><h2>1 · Základní pojmy</h2>
      <h3>Co je počítačová síť</h3><ul>
      <li><b>Síť</b> = propojení několika <b>uzlů</b> (nodes, stanic), které spolu komunikují.</li>
      <li>Technicky ji tvoří <b>přenosové médium</b>, <b>síťová karta (NIC)</b> a další komponenty.</li>
      <li>Umožňuje přenos dat a služby, například sdílení disků nebo tisk.</li>
      <li class="hl">Funkční počítač = HW + operační systém. <b>Funkční síť = HW + komunikační protokol.</b></li></ul>
      <h3>Jak se data přenáší</h3><ul>
      <li><b>Pakety</b> – data se dělí na malé části, aby neucpala síť.</li>
      <li><b>Adresy</b> – odesílatel i adresát musí být určeni jednoznačně.</li>
      <li><b>Protokol</b> – univerzální pravidla, podle kterých přenos probíhá.</li>
      <li><b>Požadavky:</b> množství, rychlost, spolehlivost, univerzálnost.</li>
      <li><b>Limity:</b> rychlost média, různorodost, množství služeb, spolehlivost a bezpečnost.</li></ul>
      <h3>Přenosový protokol</h3><ul>
      <li>Je to <b>předpis (software)</b> pro navázání spojení a přenos dat. Dělí se do <b>hierarchických vrstev</b> a nezávisí na implementaci.</li>
      <li>Umí: detekovat okolní zařízení, nastavit atributy, poznat začátek a konec paketu, určit formát paketu, najít a opravit chyby, ukončit komunikaci.</li></ul>
      <div class="cmp"><div><strong>IPX/SPX</strong><p>Adresuje <b>MAC adresami</b> (sítě Novell). Je rychlý, protože cesta je předem známá. Funguje <b>jen v LAN</b> a dnes je na ústupu.</p></div>
      <div><strong>TCP/IP</strong><p>Adresuje <b>IP adresami</b> a <b>hledá trasu</b>. Je univerzální, běží na něm celý Internet. Jde o celou „rodinu protokolů“.</p></div></div>
      <ul><li class="hl"><b>Přenosový</b> protokol (IP, IPX) přenese data sítí. <b>Aplikační</b> protokol (HTTP, DNS…) je předá konkrétní aplikaci.</li></ul></div>

    <div class="lc" id="L-osi"><h2>2 · OSI vs TCP/IP, TCP vs UDP</h2>
      <h3>Vrstvy</h3>
      <table class="lt"><tr><th>Vrstva OSI</th><th>Co dělá</th><th>Prvek</th><th>TCP/IP</th></tr>
      <tr><td>7&nbsp;Aplikační<small>data</small></td><td>služby pro aplikace</td><td></td><td rowspan="3">Aplikační</td></tr>
      <tr><td>6&nbsp;Prezentační<small>data</small></td><td>formát, kódování, šifrování</td><td></td></tr>
      <tr><td>5&nbsp;Relační<small>data</small></td><td>řízení relace</td><td></td></tr>
      <tr><td>4&nbsp;Transportní<small>segment</small></td><td>doručení, řízení toku, <b>porty</b></td><td>TCP, UDP</td><td>Transportní</td></tr>
      <tr><td>3&nbsp;Síťová<small>paket</small></td><td><b>IP</b>, směrování</td><td><b>router</b></td><td>Síťová</td></tr>
      <tr><td>2&nbsp;Linková<small>rámec</small></td><td><b>MAC</b>, rámce, CRC</td><td><b>switch</b>, NIC</td><td rowspan="2">Síťové rozhraní</td></tr>
      <tr><td>1&nbsp;Fyzická<small>bity</small></td><td>signál, médium</td><td><b>hub</b>, repeater</td></tr></table>
      <ul><li><b>Síťové rozhraní:</b> přístup k fyzickému médiu (Ethernet, Token Ring, FDDI).</li>
      <li><b>Síťová vrstva:</b> adresace a směrování (IP, ARP, RARP, ICMP, IGMP, IGRP, IPSEC). Je <b>ve všech prvcích sítě</b>.</li>
      <li><b>Transportní vrstva:</b> je <b>jen v koncových zařízeních</b>, přizpůsobuje síť potřebám aplikace.</li>
      <li><b>Aplikační vrstva:</b> programy, které síť využívají (Telnet, FTP, HTTP, DHCP, DNS).</li></ul>
      <h3>TCP nebo UDP</h3>
      <div class="cmp"><div class="yes"><strong>TCP – spolehlivý</strong><p><b>Naváže spojení</b>, posílá data <b>po menších částech</b>, příjem <b>potvrzuje</b> a hlídá <b>pořadí</b>.</p><p>Použití: <b>WWW, e-mail, SSH</b>.</p></div>
      <div class="no"><strong>UDP – jednoduchý</strong><p><b>Bez spojení</b>, celý blok v jednom datagramu. Data se mohou <b>ztratit, přehodit nebo dojít víckrát</b>.</p><p>Použití: <b>DNS, DHCP, VoIP, online hry</b>.</p></div></div>
      <ul><li><b>Port</b> = domluvené číslo, které na jednom počítači rozliší aplikace.</li>
      <li class="hl">Síťové spojení aplikace je určeno kombinací <b>IP adresa + port + transportní protokol</b>. DNS používá TCP i UDP.</li></ul></div>

    <div class="lc" id="L-pro"><h2>3 · Aplikační protokoly</h2>
      <h3>Adresy a web</h3><div class="grid2">
      <div><b>DNS</b> překládá doménová jména na IP adresy</div><div><b>DHCP</b> automaticky přiděluje IP adresy</div>
      <div><b>HTTP</b> přenáší webové stránky (WWW)</div><div><b>WebDAV</b> rozšiřuje HTTP o práci se soubory</div></div>
      <h3>Soubory</h3><div class="grid2">
      <div><b>FTP</b> přenos souborů po síti</div><div><b>TFTP</b> jednoduchý přenos souborů</div>
      <div><b>SMB</b> sdílení souborů a tiskáren ve Windows</div><div><b>NFS</b> sdílení vzdálených souborů, jako by byly lokální (Unix)</div></div>
      <h3>Pošta</h3><div class="grid2">
      <div><b>SMTP</b> odesílání e-mailů</div><div><b>POP3</b> stažení pošty ze serveru</div>
      <div><b>IMAP</b> práce se zprávami přímo na serveru</div></div>
      <h3>Správa a přístup</h3><div class="grid2">
      <div><b>Telnet</b> vzdálený terminál, nezabezpečený</div><div><b>SSH</b> vzdálený terminál, <b>zabezpečený</b></div>
      <div><b>SNMP</b> správa síťových zařízení</div><div><b>NTP</b> synchronizace přesného času</div>
      <div><b>NTLM</b> ověřování (autentizace) ve Windows</div><div><b>X11</b> zobrazení oken grafických programů v Unixu</div></div>
      <h3>Komunikace</h3><div class="grid2">
      <div><b>XMPP</b> zprávy a sledování přítomnosti (Jabber)</div><div><b>IRC</b> jednoduchý chat po Internetu</div>
      <div><b>NNTP</b> čtení a vkládání zpráv typu news</div></div></div>

    <div class="lc" id="L-adr"><h2>4 · Adresace</h2>
      <table class="lt"><tr><th></th><th>MAC</th><th>IPv4</th><th>IPv6</th></tr>
      <tr><td>Typ</td><td>fyzická (karta)</td><td>logická</td><td>logická</td></tr>
      <tr><td>Bitů</td><td><b>48</b></td><td><b>32</b></td><td><b>128</b></td></tr>
      <tr><td>Počet</td><td>≈2,8×10¹⁴</td><td>≈4×10⁹</td><td>≈3×10³⁸</td></tr>
      <tr><td>Zápis</td><td>A0-48-1C-92-DB-CF</td><td>192.168.0.1</td><td>8× 4 hexa</td></tr></table>
      <ul><li class="hl"><b>Hlavní pravidlo:</b> v jednom okamžiku nesmí být v síti dva uzly se stejnou adresou.</li>
      <li>Jedno rozhraní může mít <b>více IP adres</b>, ale stejná IP nesmí být na více rozhraních.</li></ul>
      <h3>K čemu je MAC adresa</h3><ul>
      <li>Je teoreticky neměnná, prakticky ji změnit jde.</li>
      <li>Slouží pro <b>přeskok mezi sousedními uzly</b>, identifikaci zařízení pro <b>DHCP</b>, <b>filtrování a firewall</b> a ověření připojení (WiFi).</li>
      <li><b>Proč tedy IP, když má MAC víc kombinací?</b> MAC není hierarchická, takže podle ní nejde hledat cestu mezi sítěmi.</li></ul>
      <h3>Veřejné a privátní adresy</h3><ul>
      <li class="hl">Privátní rozsahy: <b>10.0.0.0–10.255.255.255</b> · <b>172.16.0.0–172.31.255.255</b> · <b>192.168.0.0–192.168.255.255</b>. Všechno ostatní je veřejné.</li>
      <li><b>Veřejná IP</b> je dostupná z celého Internetu, proto potřebuje kvalitní <b>firewall</b>.</li>
      <li><b>Privátní IP</b> je jen pro vnitřní síť, od Internetu ji odděluje <b>NAT router</b>.</li>
      <li>Paket s privátním odesílatelem se na veřejné síti <b>okamžitě zahodí</b>. Ven musí jít <b>přes bránu (NAT)</b>.</li>
      <li>Pakety z adres mimo vnitřní rozsah (masku) se <b>ignorují</b>.</li></ul>
      <h3>Nedostatek IPv4 a APIPA</h3><ul>
      <li><b>DHCP, subnetting/CIDR a NAT/PAT</b> nedostatek jen zmírňují. Skutečné řešení je <b>IPv6</b>.</li>
      <li><b>APIPA 169.254.x.x</b> (rozsah třídy B) si zařízení přidělí samo, když <b>nedostane adresu z DHCP</b>. Fungují jen lokální služby, ven se nedostane. DHCP dál hledá <b>každé 3 minuty</b>.</li></ul></div>

    <div class="lc" id="L-msk"><h2>5 · Maska, brána, DHCP</h2>
      <ul><li>Každé zařízení potřebuje: <b>IP adresu, masku, bránu, adresu DHCP a adresu DNS</b>.</li></ul>
      <h3>Maska a brána</h3><ul>
      <li><b>Maska</b> má 32 bitů a určuje rozsah vnitřní sítě: <b>jedničky = síť, nuly = počítač</b>.</li>
      <li>Zařízení v jedné síti musí mít <b>stejnou masku a stejné první bity IP adresy</b>, jinak spolu nekomunikují ani při fyzickém propojení.</li>
      <li>Příklad: 10.10.10.x a 10.10.<b>11</b>.x s maskou /24 jsou <b>různé sítě</b>, komunikace musí jít přes <b>router</b>.</li>
      <li><b>Brána</b> = adresa routeru, přes který jdou všechny požadavky mimo domácí síť. Bývá stejná pro celou síť a zvykem je <b>.1</b> na konci.</li></ul>
      <h3>Subnetting</h3><ul>
      <li><b>Subnetting</b> rozděluje jednu síť na několik menších <b>podsítí</b>. Každý „půjčený“ bit dá <b>2× víc podsítí o poloviční velikosti</b>.</li>
      <li>V každé podsíti nejdou použít dvě adresy: první je <b>adresa sítě</b> a poslední <b>broadcast</b>.</li></ul>
      <h3>DHCP</h3><ul>
      <li>DHCP server pozná zařízení podle <b>MAC adresy</b> a přidělí mu IP z nastaveného rozsahu.</li>
      <li><b>Dynamicky</b> dostávají adresy pracovní stanice, <b>staticky</b> servery, routery a switche. Ruční nastavení má být výjimka.</li></ul></div>

    <div class="lc" id="L-dns"><h2>6 · DNS a URL</h2>
      <h3>DNS</h3><ul>
      <li>Kromě MAC rozlišujeme adresy <b>IP, DNS a URL</b>. DNS má tvar jméno.doména…doména, <b>nejvyšší doména je vpravo</b>.</li>
      <li>TCP/IP jména „neumí“, v paketu jsou jen IP adresy. <b>DNS server překládá jméno na IP</b> a odkazují na něj DNS servery vyšších domén.</li>
      <li>Přístup přes jméno je <b>vždy pomalejší</b> (dotaz navíc) a může být méně spolehlivý, proto má oblast <b>více DNS serverů</b>.</li>
      <li>Čísla v IP adrese <b>neodpovídají doménám</b>, žádný přímý vztah mezi nimi není.</li>
      <li class="hl"><b>Napadené DNS</b> vrací jiné adresy a pošle uživatele na podvodné stránky. Používej zabezpečené DNS: Cloudflare <b>1.1.1.1</b>, Google <b>8.8.8.8</b>, evropské <b>86.54.11.1</b>.</li></ul>
      <h3>URL</h3><ul>
      <li>Vznikla, aby jeden počítač (jedna IP) mohl nabízet <b>více služeb</b>. Je nezbytná pro <b>WWW</b>.</li>
      <li>Jako jediná určí <b>server, protokol, jméno a heslo, port i cestu k souboru</b>.</li>
      <li class="hl"><code>protokol://[jméno[:heslo]@]server[:port][cesta]</code></li></ul></div>

    <div class="lc" id="L-prv"><h2>7 · Aktivní a pasivní prvky</h2>
      <div class="cmp"><div><strong>Pasivní prvky</strong><p><b>Jen přenášejí</b> paket: kabely, zásuvky, konektory, patch panely, rozvaděče.</p></div>
      <div><strong>Aktivní prvky</strong><p><b>Mění chování</b> paketu: hub, switch, router, repeater, media konvertor, firewall.</p></div></div>
      <table class="lt"><tr><th>Prvek</th><th>OSI</th><th>Co dělá</th></tr>
      <tr><td><b>HUB</b></td><td>1</td><td>obnoví signál a pošle ho <b>všemi porty</b>, provoz neřídí; zpoždění jen 1 bit</td></tr>
      <tr><td><b>SWITCH</b></td><td>2</td><td>pošle data <b>jen na port adresáta</b> podle MAC; médium není sdílené</td></tr>
      <tr><td><b>ROUTER</b></td><td>3</td><td><b>spojuje alespoň 2 sítě</b> a přenáší mezi nimi data podle IP</td></tr>
      <tr><td><b>REPEATER</b></td><td>1</td><td>poškozený signál opraví a zesílí, tím <b>prodlouží dosah</b></td></tr>
      <tr><td>MODEM</td><td>–</td><td>media konvertor: převede médium a většinou analog na digitál (DSL)</td></tr>
      <tr><td>WiFi</td><td>–</td><td>převede signál z UTP na rádio (2,4 / 5 / 10 / 60 GHz)</td></tr>
      <tr><td>LiFi</td><td>–</td><td>převede signál na světlo šířené vzduchem</td></tr>
      <tr><td>PowerLine</td><td>–</td><td>přenáší data po rozvodech 230 V</td></tr></table>
      <ul><li class="hl">Hub, switch, repeater a WiFi fungují <b>v rámci LAN</b>. Pouze <b>router propojuje sítě</b>.</li>
      <li><b>Limit hubů:</b> síť 10 Mb/s max. 5 segmentů (4 huby), síť 100 Mb/s max. 3 segmenty (2 huby).</li>
      <li><b>Managovatelný switch</b> umí QoS, shaping a VLAN.</li>
      <li><b>„Jednoruký“ router</b> směruje mezi VLAN na jediném portu.</li>
      <li>V <b>mobilních ad-hoc sítích</b> si každý počítač routuje sám.</li></ul></div>

    <div class="lc" id="L-nat"><h2>8 · Služby: switch, router, NAT, PAT, firewall</h2>
      <h3>Služby switche (2. vrstva)</h3><ul>
      <li><b>Backward Learning:</b> pamatuje si, na kterém portu je která MAC. Neznámý cíl pošle všem, chová se jako hub.</li>
      <li><b>Spanning Tree (STP):</b> řeší smyčky v síti a brání <b>broadcast storm</b>. Nevýhodou je pomalost.</li>
      <li>Případně: vzdálený <b>management</b>, <b>VLAN</b> (virtuální sítě), <b>SNMP</b> (správa a hlášení stavů).</li></ul>
      <h3>Služby routeru (3. vrstva)</h3><ul>
      <li><b>Routing:</b> určuje cestu paketů podle routovacích tabulek.</li>
      <li><b>Shaping (QoS):</b> omezuje rychlost klientů.</li>
      <li><b>VPN:</b> šifrovaný kanál přes nezabezpečené médium.</li>
      <li>Dále <b>DNS, DHCP, management, NAT, PAT a firewall</b>.</li></ul>
      <h3>NAT a PAT</h3><ul>
      <li><b>NAT:</b> více zařízení s privátní adresou používá <b>jednu veřejnou IP</b>. Router si překlad uloží do tabulky pod <b>náhodným portem</b> a podle něj vrátí odpověď správnému počítači.</li>
      <li class="hl">Komunikaci musí zahájit <b>vnitřní síť</b>, zvenku se na počítač uvnitř přes NAT spojit nejde.</li>
      <li><b>Výhody:</b> šetří IPv4 adresy a skrývá vnitřní síť, ale <b>není to zásadní zabezpečení</b>.</li>
      <li><b>Nevýhody:</b> zařízení nemají reálné spojení ven, těžko se blokují zvenku, problémy s některým SW, vyšší spotřeba.</li>
      <li><b>Typy:</b> Source (mění zdrojovou IP) · Destination (mění cíl, hotspoty) · <b>Maškaráda 1:N</b> (nejčastější, domácnosti a firmy) · 1:1 (vyhrazená veřejná adresa) · CGNAT/NAT444 (překlad i uvnitř sítě poskytovatele, 100.64.0.0/10).</li>
      <li><b>PAT:</b> podmnožina NAT, pracuje na <b>3. a 4. vrstvě</b> (NAT jen na 3.). Port <b>předem nastaví správce</b>, například 8080 → 192.168.0.101:8080. Cílový server potřebuje <b>statickou IP</b>.</li></ul>
      <h3>Firewall</h3><ul>
      <li>Kontrolní bod s pravidly, který řídí provoz <b>mezi sítěmi s různou důvěryhodností</b>. Doma stačí softwarový, ve firmě se zvažuje hardwarový.</li></ul>
      <table class="lt"><tr><th>Typ</th><th>Co kontroluje</th><th>Plus / mínus</th></tr>
      <tr><td>Filtrování paketů</td><td>IP, porty, protokoly</td><td>rychlý / neanalyzuje obsah</td></tr>
      <tr><td>Stavový</td><td>stav aktivních spojení</td><td>bere kontext / náročnější</td></tr>
      <tr><td>Proxy</td><td>obsah na aplikační úrovni</td><td>hlubší analýza / zpomaluje</td></tr>
      <tr><td>NGFW</td><td>firewall + IDS/IPS + aplikace</td><td>komplexní / drahý, složitý</td></tr>
      <tr><td>Obvodový</td><td>TCP handshake a relace</td><td>rychlý / neanalyzuje obsah</td></tr>
      <tr><td>Neuronový (AI)</td><td>anomálie, i zero-day útoky</td><td>proaktivní / drahý, falešné poplachy</td></tr>
      <tr><td>Cloud (FWaaS)</td><td>služba v cloudu</td><td>levný start / závislost na konektivitě, poplatky</td></tr></table>
      <ul><li><b>Bezpečnostní politika</b> = pravidla komunikace a k tomu NAT, VPN, IDS, autentizace a správa šířky pásma.</li></ul></div>

    <div class="lc" id="L-kab"><h2>9 · Kabeláž</h2>
      <ul><li class="hl"><b>Kabely a konektory jsou nejčastější zdroj poruch.</b> Vyplatí se kvalitní projekt (strukturovaná kabeláž).</li>
      <li><b>Útlum</b> (zeslabení signálu) roste s <b>frekvencí</b>, s <b>menším průměrem</b> kabelu a s <b>délkou</b>.</li>
      <li><b>Crosstalk (přeslech)</b> = signál jednoho vodiče ruší signál v jiném.</li>
      <li><b>Pasivní prvky:</b> ochranné jsou rozvaděče, záložní zdroje a ventilace; pomocné jsou spojky, zásuvky, lišty a patch panely.</li></ul>
      <h3>Koaxiální kabel (10 Mb/s, 50 Ω, sběrnice)</h3>
      <table class="lt"><tr><th></th><th>Tenký koax</th><th>Tlustý koax</th></tr>
      <tr><td>Standard</td><td><b>10BASE-2</b> (RG-58)</td><td><b>10BASE-5</b> („Yellow“)</td></tr>
      <tr><td>Segment / síť</td><td><b>185 m</b> / 910 m</td><td><b>500 m</b> / 2 500 m</td></tr>
      <tr><td>Konektor</td><td><b>BNC</b> + T, I, terminátory</td><td><b>AUI</b></td></tr></table>
      <ul><li>Tvoří ho vodič, plastová izolace, stínění opletením a vnější pouzdro.</li>
      <li>U tenkého se na každé odbočce kabel přeruší <b>T-konektorem</b>, což způsobuje těžko zjistitelné poruchy.</li></ul>
      <h3>Kroucená dvoulinka</h3><ul>
      <li><b>4 páry</b> vodičů. <b>Zkroucení potlačuje rušení</b> a zvyšuje dosah, každý pár má jinou délku zkrutu.</li>
      <li><b>Symetrické vedení:</b> obě žíly jsou rovnocenné a signál je rozdíl potenciálů mezi nimi.</li>
      <li><b>Lanko</b> je ohebné, na kabely k PC. <b>Drát</b> je na pevné rozvody v lištách.</li>
      <li><b>Značení X/YTP:</b> před lomítkem stínění kabelu, za lomítkem stínění párů. <b>U</b> = nestíněný, <b>F</b> = fólie, <b>S</b> = opletení. Staré STP = U/FTP, staré FTP = F/UTP.</li></ul>
      <table class="lt"><tr><th>Cat</th><th>Rychlost</th><th>MHz</th><th>Délka</th></tr>
      <tr><td>5</td><td>100 Mb/s</td><td>100</td><td>100 m</td></tr><tr class="g"><td>5e ✓</td><td>1 Gb/s</td><td>100</td><td>100 m</td></tr>
      <tr class="r"><td>6 ✗</td><td>1 Gb/s</td><td>250</td><td>100 m</td></tr><tr class="g"><td>6a ✓</td><td>10 Gb/s</td><td>500–625</td><td>100 m</td></tr>
      <tr class="r"><td>7 ✗</td><td>10 Gb/s</td><td>600</td><td>100 m</td></tr><tr><td>7a</td><td>15 Gb/s</td><td>1000</td><td>100 m</td></tr>
      <tr><td>8</td><td>25 Gb/s</td><td>2000</td><td><b>30 m</b></td></tr><tr><td>8a</td><td>40 Gb/s</td><td>2000</td><td><b>30 m</b></td></tr></table>
      <ul><li class="hl"><b>Doporučení:</b> běžně <b>Cat.5E</b>, pro náročné <b>Cat.6A</b>, případně Cat.8. Cat.6 a Cat.7 se nedoporučují.</li>
      <li>Cat.6 a 7 jsou slepá kolej, protože jim chybí limit pro <b>Alien Crosstalk</b> (přeslech mezi sousedními kabely ve svazku). Proto v roce 2006 vznikla Cat.6A a výkon se hodnotí <b>přenosovou rychlostí</b>.</li></ul>
      <h3>Konektory a zapojení</h3><ul>
      <li><b>RJ45</b> má 8 kontaktů. <b>RJ11</b> je pro telefon (6 kontaktů, 2 nevyužité). <b>RJ10</b> je pro sluchátko (4 kontakty).</li>
      <li><b>Přímý kabel</b> (oba konce stejně): PC ↔ switch.</li>
      <li><b>Křížený kabel</b> (T568A na T568B): PC ↔ PC a switch ↔ switch.</li>
      <li>T568B: <span class="pin w o">b-oranž</span> <span class="pin o">oranž</span> <span class="pin w g">b-zel</span> <span class="pin b">modrá</span> <span class="pin w b">b-modrá</span> <span class="pin g">zelená</span> <span class="pin w h">b-hnědá</span> <span class="pin h">hnědá</span>. T568A má prohozený zelený a oranžový pár.</li></ul></div>

    <div class="lc" id="L-opt"><h2>10 · Optika</h2>
      <ul><li><b>Optické vlákno</b> je nevodivý vlnovod. Světlo v něm drží <b>úplný odraz</b> na rozhraní dvou prostředí (Snellův zákon).</li></ul>
      <div class="cmp"><div><strong>Jednovidové (SMF)</strong><p><b>8,5–9/125 μm</b>, jediný mód, zdroj <b>laser</b>. Na <b>dlouhé trasy</b> a WDM.</p></div>
      <div><strong>Mnohovidové (MMF)</strong><p><b>50 nebo 62,5/125 μm</b>, zdroj <b>LED / VCSEL 850 nm</b>. Levnější, na <b>krátké linky</b> (datacentrum, kampus).</p></div></div>
      <ul><li class="hl">Klíčový parametr je <b>útlum</b>: křemík asi <b>0,2 dB/km</b>, plast 50–100 dB/km. Nad 1 700 nm se vlákna nepoužívají.</li>
      <li><b>Přenosová okna:</b> O 1260–1310 · E 1360–1460 · S 1460–1530 · <b>C 1530–1562</b> · L 1560–1625 · U nad 1625 nm.</li>
      <li><b>Vlnový multiplex (WDM/DWDM)</b> přenáší víc „barev“ (vlnových délek) jedním vláknem.</li>
      <li>K přenosu je potřeba <b>vysílač se zdrojem světla</b> a <b>detektor s přijímačem</b>. V routerech jsou pro optiku sloty <b>SFP</b>.</li>
      <li>Kabel stojí 50–300 Kč/m, což je málo proti pokládce a aktivním prvkům. Proto se vždy <b>pokládá víc vláken</b>, než je potřeba.</li>
      <li>Význam <b>roste v páteřních sítích MAN a WAN</b>, v LAN klesá kvůli bezdrátu.</li>
      <li>Prakticky asi 11 Tb/s přes DWDM na 80 km, při 2,5 Gb/s asi 900 km se zesilovači EDFA.</li></ul>
      <div class="cmp"><div class="yes"><strong>Výhody</strong><p>Velká šířka pásma, nízký útlum, odolnost proti EM rušení, elektrická izolace, bezpečnost (banky, státní správa), malé rozměry.</p></div>
      <div class="no"><strong>Nevýhoda</strong><p><b>Drahé konvertory</b> a aktivní prvky.</p></div></div></div>

    <div class="lc" id="L-wif"><h2>11 · Bezdrát</h2>
      <ul><li>Bezdrát se postaví <b>rychle a na velké vzdálenosti</b>, ale je <b>méně spolehlivý a méně bezpečný</b>.</li>
      <li><b>Rádio 30 Hz – 1 GHz:</b> šíří se všesměrově (AM/FM, vysílačky, IoT).</li>
      <li><b>Mikrovlny 1 – 100 GHz:</b> šíří se přímočaře, potřebují <b>přímou viditelnost</b> (WiFi, 5G, GSM, satelity).</li></ul>
      <div class="cmp"><div><strong>Nelicencované (WiFi)</strong><p>Bez povolení ČTU a <b>zdarma</b>, ale kanál <b>nikdo nezaručí</b>. Rušení omezí směrové antény (pozor na Fresnelovu zónu).</p></div>
      <div><strong>Licencované</strong><p>Přiděluje <b>ČTU</b>, frekvence je <b>chráněná</b>. Až 622 Mb/s, dosah asi 50 km. Kapacitu nesnižuje počet klientů.</p></div></div>
      <h3>WiFi</h3><ul>
      <li><b>2,4 GHz:</b> vlna 12,5 cm, z 95 % ji pohltí voda a organické látky (stromy, dřevo).</li>
      <li><b>5 GHz:</b> vlna 6 cm, voda ji pohlcuje mnohem méně.</li>
      <li><b>6 GHz:</b> nové pásmo, kanály se nepřekrývají. <b>Nezaměňovat s WiFi 6</b>, což je jen standard.</li>
      <li><b>10 GHz:</b> jen spoje bod–bod, až 34 Mb/s, dosah až 40 km.</li>
      <li>Reálná rychlost je podle vzorkovacího teorému <b>minimálně poloviční</b> proti nominální.</li></ul>
      <table class="lt"><tr><th></th><th>WiFi 5</th><th>WiFi 6 / 6E</th><th>WiFi 7</th></tr>
      <tr><td>Std.</td><td>802.11ac</td><td>802.11ax</td><td>802.11be</td></tr>
      <tr><td>Pásma</td><td>5</td><td>2,4+5 (/+6)</td><td>2,4+5+6</td></tr>
      <tr><td>Max</td><td>6 933 Mb/s</td><td>9 608 Mb/s</td><td>46 120 Mb/s</td></tr>
      <tr><td>Kanál</td><td>160</td><td>160</td><td>320 MHz</td></tr>
      <tr><td>QAM</td><td>256</td><td>1024</td><td>4096</td></tr>
      <tr><td>Zabezp.</td><td>WPA2</td><td>WPA3</td><td>WPA4</td></tr>
      <tr><td>Novinka</td><td>40 MHz</td><td>TWT, BSS col., beamf.</td><td>MLO, Multi-RU, punct.</td></tr>
      <tr><td>Rok</td><td>2014</td><td>2019 / 2020</td><td>2024</td></tr></table>
      <ul><li><b>MESH:</b> více prvků se tváří jako jeden router (jedna síť, název, heslo). Klient se připojí k nejlepšímu signálu.</li>
      <li class="hl"><b>Základní bezpečnostní zásada WiFi:</b> změnit výchozí nastavení zařízení.</li></ul>
      <h3>Bezdrátová optika</h3><ul>
      <li><b>FSO:</b> laser nebo LED vzduchem <b>bod–bod do 5 km</b>, až 1 250 Mb/s, bez licence. Úzký svazek se těžko odposlouchává, potřebuje přímou viditelnost.</li>
      <li class="hl">Největší nepřítel FSO je <b>hustá mlha</b>, déšť ani sníh nevadí. S rádiovou zálohou dosáhne dostupnosti <b>99,999 %</b>.</li>
      <li><b>VLC:</b> přenos dat viditelným světlem LED, většinou simplexně.</li>
      <li><b>LiFi:</b> LED bliká tak rychle, že to oko nepostřehne. Nemá EM rušení a má nízkou spotřebu.</li>
      <li>Historie: photophone (Bell, 1880), český projekt <b>RONJA</b>.</li></ul></div>

    <div class="lc" id="L-blu"><h2>12 · Bluetooth, IrDA, PowerLine</h2>
      <h3>Bluetooth</h3><ul>
      <li>Pracuje v pásmu <b>2,4 GHz</b>, stejně jako Wi-Fi. Slouží k bezdrátovému připojení periferií, sluchátek nebo telefonu k PC.</li>
      <li>Proti rušení používá <b>FHSS</b> (frekvenční skákání): za sekundu udělá <b>1600 skoků</b> mezi <b>79 frekvencemi</b> s rozestupem 1 MHz.</li>
      <li>Dosah: třída 1 až <b>100 m</b> na volném prostranství, běžná zařízení reálně asi <b>10–30 m</b>.</li>
      <li>Díky IoT je dnes zase populární (nízkoenergetický <b>Bluetooth Smart</b>).</li></ul>
      <div class="cmp"><div class="yes"><strong>Bluetooth</strong><p><b>Nízká spotřeba</b>, jednoduché párování, levná výroba, krátký dosah. Ideální pro hodinky, sluchátka a náramky.</p></div>
      <div><strong>Wi-Fi</strong><p><b>Vyšší rychlost</b> a <b>větší dosah</b>. Ideální pro připojení k Internetu a síťové aplikace. Obě technologie se doplňují.</p></div></div>
      <h3>Infračervený přenos (IrDA)</h3><ul>
      <li>Vlnové délky <b>760 nm až 1 mm</b> (tepelné záření). Zařízení na sebe musí <b>„vidět“</b> a být blízko, typicky desítky centimetrů.</li>
      <li>Dnes ho nahradil <b>Bluetooth</b>: je rychlejší, nemusí se mířit a má větší dosah, ale musí se párovat a je méně bezpečný.</li></ul>
      <table class="lt"><tr><th>Standard</th><th>Rychlost</th><th>Poznámka</th></tr>
      <tr><td>IrDA 1.0</td><td>do 15 kb/s</td><td>původní verze</td></tr>
      <tr><td>IrDA 1.1</td><td>do 4 Mb/s</td><td>IrDA Data: mobily, notebooky, tiskárny</td></tr>
      <tr><td>VFIR</td><td>do 6 Mb/s</td><td>Very Fast Infrared</td></tr>
      <tr><td>IrDA Control</td><td>75 kb/s</td><td>dosah asi 5 m: myši, klávesnice, ovladače TV</td></tr></table>
      <h3>PowerLine (přenos po elektrických rozvodech)</h3><ul>
      <li>Adaptér se zasune do <b>zásuvky</b>, k počítači nebo routeru vede UTP kabel. Data jdou po stejných vodičích jako napájení.</li>
      <li class="hl">Podmínka: zásuvky musí být <b>propojené</b>, byt nesmí být rozdělen na několik <b>fází</b>. Funguje jen <b>v rámci budovy</b>.</li>
      <li>Hodí se tam, kde je <b>Wi-Fi slabá</b>, a nechceš tahat nový kabel. Spojení je stabilní a má nízkou latenci.</li></ul>
      <table class="lt"><tr><th>Specifikace</th><th>Rychlost</th></tr>
      <tr><td>HomePlug 1.0 (2001)</td><td>až 14 Mbit/s</td></tr>
      <tr><td>HomePlug AV (2005)</td><td>až 200 Mbit/s</td></tr>
      <tr class="g"><td>HomePlug AV2 (2012)</td><td>v řádu Gbit/s</td></tr>
      <tr class="g"><td>G.hn</td><td>až 2000 Mb/s, i po telefonních linkách a koaxu</td></tr>
      <tr><td>HomePlug Green PHY</td><td>nízká rychlost, o 78 % nižší spotřeba: chytré měřáky, spotřebiče, nabíjení aut</td></tr></table>
      <div class="cmp"><div class="yes"><strong>Výhody</strong><p>Rychlá realizace bez nových kabelů, mobilita (adaptér přeneseš do jiné zásuvky).</p></div>
      <div class="no"><strong>Nevýhody</strong><p>Nižší rychlost a šířka pásma (vyšší latence) než metalická síť, jen uvnitř budovy.</p></div></div>
      <ul><li class="hl">Do bytu nebo domu dnes <b>HomePlug AV2</b> nebo <b>G.hn</b>. Adaptéry kupuj ze <b>stejné rodiny</b>, AV2 a G.hn naslepo nekombinuj.</li>
      <li>V energetice (smart metering) se používají <b>IEEE 1901.2</b>, <b>G3-PLC</b> a <b>PRIME</b>.</li></ul></div>

    <div class="lc" id="L-stk"><h2>13 · Strukturovaná kabeláž</h2>
      <ul><li><b>Strukturovaná kabeláž</b> je univerzální a standardizovaný rozvod LAN, který dovolí propojit libovolné uzly sítě.</li>
      <li>Přenáší digitální i analogové signály a používá kabely se <b>čtyřmi kroucenými páry</b> a <b>optické kabely</b>.</li>
      <li>Přípojné body se instalují i tam, kde <b>zatím nejsou potřeba</b>, protože se počítá s budoucími potřebami. Každý bod je univerzální.</li>
      <li>Musí mít technickou i morální životnost <b>alespoň 8 let</b>. Pro chod firmy je kritická.</li></ul>
      <h3>Z čeho se vždy skládá</h3><div class="grid2">
      <div><b>Horizontální</b> rozvody</div><div><b>Vertikální</b> rozvody (je-li potřeba)</div>
      <div><b>Telekomunikační zásuvky</b></div><div><b>Patch panely</b> a <b>patch kabely</b></div>
      <div><b>Rozvaděče</b> (rack) a chráničky</div><div><b>Dokumentace</b> a <b>certifikované měření</b></div></div>
      <h3>Normy</h3><ul>
      <li><b>ISO/IEC 11801:2017</b> je mezinárodní norma s požadavky na strukturovanou kabeláž.</li>
      <li><b>ČSN EN 50173</b> definuje funkční prvky: rozvodna areálu <b>CD</b> → rozvodna budovy <b>BD</b> → rozvodna patra <b>FD</b> → konsolidační bod <b>CP</b> → zásuvka <b>TO</b>. Od zásuvky vede kabel ke koncovému zařízení.</li>
      <li><b>ČSN EN 50174</b> popisuje postupy instalace, hlavně odstupy od zdrojů rušení.</li></ul>
      <h3>Délky</h3>
      <table class="lt"><tr><th>Část</th><th>Maximum</th></tr>
      <tr class="g"><td>Celý kanál</td><td>100 m</td></tr>
      <tr><td>Pevný horizontální kabel</td><td>90 m</td></tr>
      <tr><td>Propojovací (patch) kabely</td><td>5 m</td></tr>
      <tr><td>Kabely na pracovišti u zásuvky pro více uživatelů</td><td>20 m</td></tr></table>
      <h3>Instalace podle ČSN EN 50174</h3><ul>
      <li>Datové kabely nevést u zdrojů rušení: silové vodiče, elektromotory, zářivky.</li>
      <li>V otevřeném žlabu dodržet od zářivek a stabilizátorů aspoň <b>130 mm</b>.</li>
      <li>Datový a silový kabel se kříží pod úhlem <b>90°</b>.</li>
      <li>Stíněný datový kabel kratší než <b>35 m</b> se oddělovat nemusí. U delšího se odděluje celá délka kromě posledních <b>15 m</b> u zásuvky.</li></ul>
      <table class="lt"><tr><th>Napájecí + datový kabel</th><th>Bez děliče</th><th>Hliník</th><th>Ocel</th></tr>
      <tr class="r"><td>nestíněný + nestíněný</td><td>200 mm</td><td>100 mm</td><td>50 mm</td></tr>
      <tr><td>nestíněný + stíněný</td><td>50 mm</td><td>20 mm</td><td>5 mm</td></tr>
      <tr><td>stíněný + nestíněný</td><td>30 mm</td><td>10 mm</td><td>2 mm</td></tr>
      <tr class="g"><td>stíněný + stíněný</td><td>0</td><td>0</td><td>0</td></tr></table>
      <div class="cmp"><div class="yes"><strong>Strukturovaná</strong><p>Řádově <b>dražší</b>, ale má řádově <b>nižší poruchovost</b> a výrazně lépe se modernizuje.</p></div>
      <div class="no"><strong>Klasická</strong><p>Levnější, ale víc poruch a horší modernizace. Ne vždy je strukturovaná opravdu potřeba a ne vše, co se tak prodává, opravdu strukturované je.</p></div></div></div>

    <div class="lc" id="L-iot"><h2>14 · Internet věcí (IoT)</h2>
      <ul><li><b>IoT</b> je zatím vágní pojem s různými definicemi, jehož význam se vyvíjí. Nemusí jít ani o Internet, ani o fyzické věci.</li>
      <li>Jde o fyzické nebo virtuální objekty se <b>senzory</b> a softwarem, které si vyměňují data přes Internet nebo jinou síť.</li>
      <li class="hl">Cílem je <b>řízení bez zásahu člověka</b>: méně chyb, rychlejší reakce a lepší (optimalizované) řízení. Často se spojuje s <b>Industry 4.0</b> a Mobility 4.0.</li></ul>
      <h3>Základní struktura</h3><ul>
      <li><b>Věci</b> jsou jednodušší zařízení v místní síti. Generují „<b>malá data</b>“, třeba teplotu, vlhkost nebo polohu.</li>
      <li><b>Lokální brána</b> obsahuje základní logiku, data shromáždí a předá je do sítě vyšší úrovně (Internetu).</li>
      <li><b>Cloud</b> jsou servery v datových centrech. Spojují data z mnoha lokálních sítí, a tak vznikají „<b>velká data</b>“.</li></ul>
      <h3>Komunikační technologie</h3><div class="grid2">
      <div><b>LPWAN</b> (Low-Power Wide-Area): málo energie, velký dosah – LoRaWAN, Sigfox</div><div><b>Sigfox</b> pro nízkopříkonová zařízení s málem dat (elektroměry, čidla)</div>
      <div><b>NarrowBand IoT</b> je úzkopásmová LPWA technologie v sítích GSM a LTE</div><div><b>MQTT</b> je jednoduchý a nenáročný protokol nad TCP/IP</div>
      <div><b>ZigBee</b> stojí na IEEE 802.15.4, PAN do 75 m, průmysl a senzory</div><div><b>Z-Wave</b> slouží k domácí automatizaci, stovky výrobců</div>
      <div><b>MiWi</b> je bezdrátový protokol firmy Microchip s dosahem 20–50 m</div><div><b>Bluetooth Smart</b> má nízkou spotřebu: zdraví, fitness, zábava</div></div>
      <ul><li>Použití: chytrá domácnost, nositelná elektronika, zdravotnictví, průmysl (prediktivní údržba), doprava, chytré město, energetika, logistika.</li>
      <li class="hl">Hlavní výzva IoT je <b>bezpečnost a ochrana soukromí</b>.</li></ul></div>

    <div class="lc" id="L-top"><h2>15 · Typy sítí, topologie, architektura</h2>
      <h3>Podle velikosti území</h3>
      <table class="lt"><tr><th>Síť</th><th>Dosah</th><th>Technologie</th></tr>
      <tr><td>PAN</td><td>cm až několik metrů</td><td>USB, Bluetooth, IrDA, FireWire</td></tr>
      <tr><td>LAN</td><td>stovky metrů</td><td>Ethernet, Wi-Fi</td></tr>
      <tr><td>MAN</td><td>město, do cca 75 km</td><td>ATM, FDDI, SMDS, WiMAX</td></tr>
      <tr><td>WAN</td><td>bez omezení</td><td>ATM, X.25, MobileFi</td></tr></table>
      <ul><li>Novější dělení přidává <b>GAN</b> (globální) a <b>CAN</b> (kampus). Pojmy <b>VLAN</b> a <b>VPN</b> s velikostí sítě nesouvisí.</li>
      <li><b>LAN</b> je lokální, homogenní, uživatelsky přívětivá a bezpečná. Přináší sdílení dat a prostředků, vyšší spolehlivost, ochranu dat a komunikaci mezi uživateli.</li></ul>
      <div class="cmp"><div><strong>Fyzická topologie</strong><p>Jak jsou zařízení <b>skutečně propojená</b>: kde stojí, jak vedou kabely, jaké prvky tvoří strukturu.</p></div>
      <div><strong>Logická topologie</strong><p>Jak spolu zařízení <b>reálně komunikují</b>, tedy jak tečou rámce a pakety. Vytváří ji VLAN, STP, routing nebo VPN.</p></div></div>
      <h3>Topologie LAN</h3>
      <table class="lt"><tr><th>Topologie</th><th>Výhody</th><th>Nevýhody</th></tr>
      <tr><td>Sběrnice (koax, T-konektory, terminátory)</td><td>méně kabelu, snadná realizace</td><td>přerušení vedení vyřadí celou větev</td></tr>
      <tr class="g"><td>Hvězda (kroucená dvoulinka, hub/switch)</td><td>porucha kabelu odpojí jen jednu stanici, závada se snadno hledá</td><td>mohutnější svazek kabelů, nutné aktivní prvky</td></tr>
      <tr><td>Strom (hvězdy propojené dalšími rozbočovači)</td><td>stejné jako u hvězdy, dobře se rozšiřuje</td><td>výpadek rozbočovače odpojí celou jeho větev</td></tr>
      <tr><td>Kruh (Token Ring)</td><td>jednoduché předávání zpráv, kontrola neporušenosti po oběhu</td><td>porucha vyřadí celou síť; odpojené stanice přemosťuje jednotka MAU</td></tr></table>
      <ul><li>U sběrnice i hvězdy s hubem se zpráva šíří celou sítí, vzniká <b>kolizní síť</b> a klesá propustnost. Pomáhá switch nebo router.</li>
      <li><b>FDDI:</b> 100 Mb/s, <b>dvojitý protisměrný kruh</b> po optickém vlákně (max. 100 km, opakovač asi každé 2 km, až 500 počítačů). Při výpadku primárního kruhu data jdou sekundárním opačným směrem.</li></ul>
      <h3>Architektura</h3>
      <div class="cmp"><div><strong>Peer-to-peer (bez serveru)</strong><p>Každá stanice je „tak trochu“ server, takže je náročnější na HW. Je odolnější, ale hůř se spravuje a zabezpečuje.</p></div>
      <div><strong>Klient-server</strong><p>Centrální správa a bezpečnostní politika až na úroveň uživatele. Snese větší zátěž, ale server je jediný bod selhání.</p></div></div>
      <ul><li class="hl">Od zhruba <b>15 stanic</b> už podle přednášky nemá smysl uvažovat o jiné než serverové síti.</li></ul></div>

    <div class="lc" id="L-wan"><h2>16 · Připojení k Internetu (WAN)</h2>
      <ul><li>Typ připojení se vybírá podle požadované <b>kvality</b> (rychlost, spolehlivost, bezpečnost), objemu dat, <b>ceny</b> a toho, co je v dané lokalitě vůbec k dispozici.</li></ul>
      <table class="lt"><tr><th>Připojení</th><th>Rychlost</th><th>Co si pamatovat</th></tr>
      <tr class="r"><td>Telefonní linka (vytáčené)</td><td>max. 56 kb/s</td><td>není trvalé, jen nouzově pro jeden PC</td></tr>
      <tr><td>ISDN</td><td>64 (128) kb/s</td><td>digitální linka, až 8 zařízení, současně 2</td></tr>
      <tr><td>ADSL</td><td>jednotky až desítky Mb/s</td><td>asymetrické: k uživateli rychleji; s dálkou od ústředny rychlost klesá</td></tr>
      <tr><td>VDSL2</td><td>až 100 Mb/s oběma směry</td><td>jen do 300 m vedení, pásmo až 30 MHz, stávající telefonní kabely</td></tr>
      <tr><td>Kabelová televize</td><td>až 2 Gb/s</td><td>kabelový modem; rychlé a levné, ale ne všude dostupné</td></tr>
      <tr><td>Mobilní síť</td><td>LTE až 225 Mb/s, 5G prakticky 600 Mb/s</td><td>2G 236 kb/s, 3G v ČR vypnuto, 6G se testuje</td></tr>
      <tr class="g"><td>Pevný datový okruh</td><td>podle smlouvy</td><td>jedno z nejspolehlivějších, 10 až 50 tisíc Kč měsíčně</td></tr>
      <tr class="g"><td>Optické vlákno</td><td>stovky Mb/s a víc</td><td>pro firmy s velmi vysokými nároky na rychlost a spolehlivost</td></tr>
      <tr><td>Satelit (KA-SAT, Starlink)</td><td>stovky Mb/s</td><td>jeden vysílač pokryje celý kontinent; vyšší odezva a cena</td></tr></table>
      <ul><li>U <b>DSL</b> rozhoduje vzdálenost od ústředny: přes 3 km může „až 20 Mbit/s“ dát jen kolem 5 Mbit/s, ve 500 m asi 18 Mbit/s.</li>
      <li><b>DSL bonding</b> sloučí kapacitu víc linek. Dvojnásobek to nedá, agregace má režii až 5 %.</li>
      <li>Bezdrátová místní smyčka a PowerLine jsou možné, ale kvalita bývá problém.</li>
      <li class="hl">Firma, která je na připojení <b>životně závislá</b>, má mít vždy aspoň <b>dva různé způsoby připojení</b>. A řešení má jít později rozšířit.</li></ul></div>

    <div class="lc" id="L-int"><h2>17 · Internet, ping, traceroute</h2>
      <ul><li class="hl">Nezaměňuj pojmy <b>počítačová síť</b>, <b>TCP/IP</b> a <b>Internet</b>. Internet je „<b>síť sítí</b>“, propojení různých sítí po celém světě protokolem TCP/IP. Není to jedna fyzická síť.</li>
      <li>Sítě LAN a MAN se k páteřním rozvodům připojují přes <b>bránu</b> (gateway).</li>
      <li>Díky TCP/IP je Internet nezávislý na hardwaru, softwaru i přenosovém médiu. <b>Jediná podmínka</b> provozu je <b>jedinečná IP adresa</b> každého počítače.</li>
      <li>Služby Internetu jsou různé <b>aplikační protokoly nad TCP/IP</b>. TCP/IP je celá rodina protokolů (protocol suite), proto se o něm mluví i v množném čísle.</li>
      <li>Rychlý růst počtu uživatelů vedl ke „krizi Internetu“ kvůli <b>nedostatku IP adres</b>.</li></ul>
      <table class="lt"><tr><th>Vrstva</th><th>Adresa</th></tr>
      <tr><td>Aplikační</td><td>aplikace a její protokol</td></tr>
      <tr><td>Transportní (TCP/UDP)</td><td>port</td></tr>
      <tr><td>Síťová (IP)</td><td>IP adresa, cesta</td></tr>
      <tr><td>Fyzická (síťová karta)</td><td>MAC adresa</td></tr></table>
      <div class="cmp"><div><strong>Ping</strong><p>Pošle krátký rámec na uzel a zjistí, <b>zda a za jak dlouho odpoví</b>. Test dostupnosti jednoho uzlu.</p></div>
      <div><strong>Traceroute</strong><p>Otestuje <b>všechny uzly na trase</b> až k cíli. Ukáže, kde na cestě je problém: u tebe, v LAN, u providera, nebo dál.</p></div></div>
      <ul><li>Traceroute prozrazuje strukturu sítě a útočníci ho zneužívali k hledání slabých míst. Proto ho mnoho správců <b>blokuje</b> a trasování často skončí na hranici lokální sítě.</li></ul></div>

    <div class="lc" id="L-rem"><h2>18 · Telnet, SSH, FTP</h2>
      <div class="cmp"><div class="no"><strong>Telnet · TCP 23</strong><p>Textový <b>vzdálený terminál</b>, server ovládáš jako z jeho konzole. Jméno i heslo jdou po síti <b>nešifrovaně</b>. Není to vzdálená plocha.</p></div>
      <div class="yes"><strong>SSH · TCP 22</strong><p>Bezpečná náhrada Telnetu: <b>autentizace</b> obou stran, <b>šifrování</b> a <b>integrita</b> dat. Server je SSH démon (sshd), klient ve Windows třeba PuTTY.</p></div></div>
      <ul><li>SSH nahrazuje Telnet, RLogin a RSH. Navíc umí <b>tunelování</b>, přesměrování TCP portů a X11 a bezpečný přenos souborů <b>SFTP</b> a <b>SCP</b>.</li></ul>
      <h3>FTP – přenos souborů</h3><ul>
      <li>Jeden z nejstarších protokolů, klient-server. Port <b>21</b> = řízení a příkazy, port <b>20</b> = přenos dat.</li>
      <li>Umí <b>jen přenos souborů</b>, příkazy OS ani programy na serveru nespustí.</li>
      <li>Nevýhody: hesla i soubory jdou jako <b>běžný text</b>, používá víc spojení a má dlouhou odezvu (nehodí se na mnoho malých souborů).</li>
      <li>Při dlouhém přenosu je řídicí port nečinný a firewall může spojení přerušit. Data se přitom mohou přenést úspěšně, ale hlásí se chyba.</li></ul>
      <div class="cmp"><div><strong>Aktivní režim</strong><p>Datové spojení navazuje <b>server</b>, klient naslouchá. Problém, když je klient za <b>NAT</b>.</p></div>
      <div class="yes"><strong>Pasivní režim</strong><p>Datové spojení navazuje <b>klient</b> na adresu a port, které mu server poslal. Je bezpečnější a za NAT funguje.</p></div></div>
      <ul><li class="hl"><b>SFTP</b> = šifrovaný přenos souborů přes <b>SSH</b>. Pozor na záměnu s <b>FTP přes TLS</b> (FTPS, metoda AUTH SSL), což je šifrované klasické FTP.</li></ul></div>

    <div class="lc" id="L-mai"><h2>19 · E-mail: SMTP, POP3, IMAP</h2>
      <h3>Jak putuje e-mail</h3><ul>
      <li>Klient pošle zprávu protokolem <b>SMTP</b> na poštovní server (<b>MTA</b>).</li>
      <li>MTA vezme doménu za zavináčem a v <b>DNS</b> najde její <b>MX záznam</b>, tedy server, který pro doménu přijímá poštu.</li>
      <li>MTA zprávu doručí protokolem SMTP na cílový server a ten ji uloží do schránky adresáta.</li>
      <li>Adresát si zprávu přečte přes <b>POP3</b> nebo <b>IMAP</b>, případně ve webovém rozhraní.</li>
      <li class="hl">SMTP = <b>odesílání</b> (z klienta i mezi servery). POP3 a IMAP = <b>čtení</b> ze serveru. V tlustém klientovi se nastavuje SMTP a k tomu POP3 nebo IMAP.</li></ul>
      <div class="cmp"><div><strong>Tlustý klient</strong><p>Program v počítači: Thunderbird, Outlook, eM Client, The Bat!</p></div>
      <div><strong>Tenký klient</strong><p>Webové rozhraní v prohlížeči (webmail). Pro citlivá a firemní data se nedoporučuje.</p></div></div>
      <h3>Porty</h3>
      <table class="lt"><tr><th>Protokol</th><th>Bez šifrování</th><th>Šifrovaně</th></tr>
      <tr><td>POP3</td><td>110</td><td>995</td></tr>
      <tr><td>IMAP</td><td>143</td><td>993</td></tr>
      <tr><td>SMTP</td><td>25 (587 volitelně)</td><td>465</td></tr></table>
      <div class="cmp"><div><strong>POP3</strong><p>Stáhne zprávy do klienta (i spam) a obvykle je smaže ze serveru. Ke schránce smí <b>jen jeden klient</b>. Je jednoduchý. Odpovědi serveru začínají <b>+OK</b> nebo <b>-ERR</b>, příkazy USER, PASS, STAT, LIST, RETR, DELE, QUIT.</p></div>
      <div class="yes"><strong>IMAP</strong><p>Zprávy a složky zůstávají <b>na serveru</b>, stahuje se jen potřebné (záhlaví, jednotlivé MIME části). Umí <b>víc klientů</b> najednou, stav zpráv se synchronizuje, hledá se na serveru.</p></div></div>
      <ul><li><b>APOP</b> chrání heslo u POP3 hashem MD5. Celou komunikaci POP3 i IMAP jde šifrovat přes SSL/TLS.</li>
      <li>Nevýhody IMAP: je složitější (víc chyb v implementaci), hledání ve velké schránce zatíží server a potřebuje trvalé připojení.</li>
      <li>Rozumná velikost e-mailu je řádově <b>jednotky MB</b>, větší soubory patří do cloudu.</li>
      <li class="hl">Webmail nikdy přes <b>nezabezpečenou síť</b> (veřejná Wi-Fi) a vždy jen přes <b>https://</b>. Nejvíc průniků do systémů vede právě přes poštu.</li></ul></div>

    <div class="lc" id="L-msb"><h2>20 · E-mail: bezpečnost a etika</h2>
      <h3>Hrozby</h3><div class="grid2">
      <div><b>Phishing</b>: podvodná zpráva, která se vydává za důvěryhodný zdroj a láká hesla nebo čísla karet</div><div><b>SPAM</b>: nevyžádaná hromadná zpráva bez souhlasu adresátů</div>
      <div><b>Malware</b>: škodlivý software, který poškodí zařízení nebo ukradne data</div><div><b>Hoax</b>: poplašná nebo bludná zpráva, která žádá o další rozeslání (řetězový e-mail)</div></div>
      <ul><li>Hoax škodí: obtěžuje, zatěžuje linky a servery, odesílateli bere důvěryhodnost, <b>šíří adresy příjemců</b> a někdy radí nebezpečný zásah (smaž soubor…).</li></ul>
      <h3>Ochrana domény (vše jsou TXT záznamy v DNS)</h3>
      <table class="lt"><tr><th></th><th>Co dělá</th><th>Chrání</th></tr>
      <tr><td>SPF</td><td>seznam serverů, které smí posílat poštu za doménu</td><td>proti podvržené adrese odesílatele; <b>obsah nechrání</b></td></tr>
      <tr><td>DKIM</td><td>digitální podpis privátním klíčem, ověření veřejným klíčem z DNS</td><td>integritu obsahu a původ z domény</td></tr>
      <tr class="g"><td>DMARC</td><td>politika (odmítnout, spam) a reporty; kontroluje shodu domény From (alignment)</td><td>proti spoofingu; potřebuje SPF i DKIM</td></tr></table>
      <h3>Etika</h3><ul>
      <li>Piš jasně a stručně, s výstižným předmětem. VELKÁ PÍSMENA působí agresivně.</li>
      <li><b>To</b> = hlavní příjemci, <b>CC</b> = kopie pro informaci, <b>BCC</b> = skrytá kopie, třeba u hromadné zprávy kvůli soukromí.</li>
      <li>Odpovídej v přiměřené době, obvykle do <b>24–48 hodin</b>. Nepřeposílej zprávy bez souhlasu a citlivé údaje neposílej nešifrovaně.</li>
      <li>Velké přílohy raději přes cloud. Neklikej na podezřelé odkazy, používej silná hesla a dvoufaktorové ověření.</li>
      <li>Adresu zbytečně nezveřejňuj, spammeři adresy z webu sbírají.</li></ul></div>

    <div class="lc" id="L-sem"><h2>21 · Praxe ze seminářů</h2>
      <ul><li>Podrobné návody s obrázky najdeš v záložce <b>Semináře</b> (dole v liště). Tady je jen to, co se vyplatí umět zpaměti.</li></ul>
      <h3>Režimy AP (seminář 6)</h3>
      <table class="lt"><tr><th>Režim</th><th>Co dělá</th></tr>
      <tr><td>Access Point</td><td>z kabelu udělá Wi-Fi (SSID a heslo)</td></tr>
      <tr><td>Multi-SSID</td><td>víc Wi-Fi sítí s různým zabezpečením a VLAN (firma a hosté)</td></tr>
      <tr><td>Repeater</td><td>přijme Wi-Fi, zesílí ji a vyšle dál; SSID a heslo zůstávají</td></tr>
      <tr><td>Client</td><td>připojí se k Wi-Fi a předá ji kabelem <b>jednomu</b> zařízení bez Wi-Fi karty</td></tr>
      <tr><td>Bridge with AP</td><td>bezdrátový most ke <b>celé další LAN</b> a k tomu vlastní Wi-Fi</td></tr></table>
      <ul><li>K novému AP se poprvé připojíš tak, že PC dáš <b>ručně IP ze stejného rozsahu</b> jako AP. Na AP pak <b>vypneš DHCP</b>, pokud ho v síti už má router.</li>
      <li>Zabezpečení <b>WPA/WPA2-Personal</b> (WEP je zastaralý). Pro firmu navíc filtrování <b>MAC adres</b>, pro hosty samostatné SSID.</li></ul>
      <h3>Mikrotik (semináře 7 a 9)</h3><ul>
      <li><b>WinBox</b> nebo WebFig, úvodní stránka <b>Quick Set</b>: připojení (Static, Automatic, PPPoE), Local Network, DHCP, NAT, Wi-Fi.</li>
      <li>Nabídka <b>IP</b>: Addresses, DHCP Server, Firewall, Routes, Pool. <b>System</b>: uživatelé, zálohy, <b>Reset Configuration</b>.</li>
      <li>DNS pro klienty: IP → DHCP Server → <b>Networks</b>. Stálá adresa pro PC: <b>Leases → Make Static</b>. Na PC pak <b>ipconfig /renew</b>.</li>
      <li class="hl"><b>Port mapping</b> (PAT): venkovní port routeru → IP a port serveru uvnitř. Zvenku může být jiný port (8888) než na serveru (80).</li></ul>
      <h3>Řetěz sítí (seminář 8)</h3><ul>
      <li>Každá lavice má svůj router a dostává Internet ze sítě před sebou. Každá síť proto potřebuje <b>jiný rozsah</b> než síť před ní.</li>
      <li>Nejdřív musí Internet fungovat <b>všem</b>, teprve potom se zpřístupní kamera přes port mapping na každém routeru v řadě.</li></ul></div>
`,

  // ======================= SEMINÁŘE (záložka Semináře) =======================
  // { n, title, lead, date, kind, html }. Obrázky: src="sem/upcs/…" = soubory v src/seminare/upcs/ (vyrábí scripts/seminar_assets.py).
  // Bloky: .sem-sum (v kostce), .sc (část s nadpisem h2), ol.steps (kroky), p.why (proč), .tip, .warn, .def (obhajoba), .task (zadání),
  // figure.sf (obrázek s popiskem, klepnutím se zvětší), .sg (mřížka obrázků), table.lt, .cmp, .grid2 jako v Learningu.
  seminars: [
  { n: 6, date: "29. 10.", kind: "Návod", title: "Wi-Fi: režimy přístupového bodu",
    lead: "Access Point, Repeater, Client a Bridge. Jak nastavit TP-Link jako přístupový bod a jako klienta cizí Wi-Fi.",
    html: `
<div class="sem-sum"><h2>V kostce</h2><ul>
<li>Přístupový bod (<b>AP</b>) umí několik <b>režimů</b>. Liší se tím, jestli síť dostává kabelem a vysílá ji vzduchem, nebo naopak.</li>
<li>TP-Link AP má z výroby adresu <code>192.168.0.254</code> a přihlášení <code>admin</code> / <code>admin</code>. Aby se k němu PC dostalo, musí mít <b>ručně nastavenou IP ze stejné sítě</b> (192.168.0.x).</li>
<li><b>DHCP smí v síti běžet jen jednou</b>, na routeru. Na AP ho proto vypínáš.</li>
<li>Wi-Fi zabezpečíš <b>WPA2-Personal</b> s heslem 8 až 63 znaků. <b>WEP</b> je zastaralý a dá se prolomit.</li>
<li>Režim <b>Client</b> udělá z AP „Wi-Fi kartu na kabelu“ pro zařízení, které Wi-Fi nemá.</li>
</ul></div>

<div class="sc"><h2>1 · Režimy přístupového bodu</h2>
<p>Ve všech schématech je nahoře router, který rozdává adresy (<b>DHCP</b>). U přístupových bodů je DHCP <b>přeškrtnuté</b>: adresy přiděluje dál jen router a AP data jen přeposílá.</p>
<table class="lt"><tr><th>Režim</th><th>Co dělá</th><th>Kdy ho použiješ</th></tr>
<tr><td>Access Point</td><td>Z drátové sítě udělá bezdrátovou (kabel → vzduch). Klienti se připojí přes SSID a heslo.</td><td>Router má jen kabely a ty potřebuješ Wi-Fi.</td></tr>
<tr><td>Multi-SSID</td><td>Jako Access Point, ale vysílá <b>víc sítí (SSID)</b>, každou s jiným zabezpečením, třeba každou do jiné VLAN.</td><td>Firma: zvlášť síť pro zaměstnance a pro hosty.</td></tr>
<tr><td>Repeater <small>Range Extender</small></td><td>Chytí signál existující Wi-Fi, zopakuje ho a zesílí. SSID a heslo obvykle zůstávají stejné.</td><td>Signál nedosáhne do vzdálené místnosti a kabel tam nevede.</td></tr>
<tr><td>Client</td><td>Připojí se vzduchem k jinému AP a síť vydá na svůj drátový port (vzduch → kabel). Na portu se čeká <b>jedno zařízení</b>.</td><td>PC, konzole nebo tiskárna bez Wi-Fi karty.</td></tr>
<tr><td>Bridge with AP</td><td>Připojí se k jinému AP (bezdrátový most) a zároveň vytvoří vlastní Wi-Fi. Za drátovým portem může být <b>celá další LAN</b>.</td><td>Propojení dvou sítí, kam nejde kabel, třeba dvou budov.</td></tr>
</table>
<div class="sg">
<figure class="sf"><img src="sem/upcs/s6-rezim-ap.webp" width="1161" height="805" alt="Schéma režimu Access Point"><figcaption><b>Access Point.</b> AP je kabelem v routeru a vysílá Wi-Fi pro telefon a notebook. Adresy jim dává router.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s6-rezim-repeater.webp" width="1200" height="888" alt="Schéma režimu Repeater"><figcaption><b>Repeater.</b> Druhý AP chytí Wi-Fi prvního a vysílá ji dál, takže dosáhne i ke vzdálenějším zařízením.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s6-rezim-client.webp" width="1112" height="980" alt="Schéma režimu Client"><figcaption><b>Client.</b> Spodní AP se vzduchem připojí k hornímu a notebook je v něm kabelem.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s6-rezim-bridge.webp" width="1200" height="998" alt="Schéma režimu Bridge with AP"><figcaption><b>Bridge with AP.</b> Za mostem je switch s dalšími PC (celá LAN) a k tomu vlastní Wi-Fi pro telefon.</figcaption></figure>
</div>
<div class="tip"><b>Jak si to zapamatovat:</b> rozhoduje, kde je kabel. Access Point: kabel na vstupu, Wi-Fi na výstupu. Client: Wi-Fi na vstupu, kabel pro jedno zařízení. Bridge: Wi-Fi na vstupu, kabel pro celou síť.</div>
</div>

<div class="sc"><h2>2 · Nastavení AP jako Access Point</h2>
<figure class="sf"><img src="sem/upcs/s6-schema-ap.webp" width="1053" height="672" alt="Schéma zapojení AP k routeru"><figcaption>Zapojení: router rozdává DHCP, PC 1, PC 2 a AP jsou v něm kabelem. DHCP na AP bude vypnuté.</figcaption></figure>
<h3>Stejný, nebo jiný rozsah adres?</h3>
<p>Zadání chce, abyste probrali obě varianty. AP má jen <b>adresu pro správu</b>, na kterou chodíš prohlížečem. Data klientů přes něj tečou v obou variantách stejně a adresy jim dává router.</p>
<div class="cmp"><div><strong>a) Stejný rozsah jako router</strong><p>AP dostane adresu ze sítě routeru, například <code>192.168.1.250</code>, a to mimo rozsah, který rozdává DHCP.</p><p><b>Plus:</b> AP spravuješ z kteréhokoli PC v síti a nic se nepřenastavuje.</p><p><b>Minus:</b> ke správě se dostane každý v síti, takže je nutné změnit heslo admin.</p></div>
<div><strong>b) Jiný rozsah než router</strong><p>AP si nechá výrobní <code>192.168.0.254</code>, zatímco síť je třeba <code>192.168.1.x</code>.</p><p><b>Plus:</b> klientům Wi-Fi to nevadí a správa je z běžné sítě „schovaná“.</p><p><b>Minus:</b> pro každou změnu musíš PC přepnout na ruční IP 192.168.0.x.</p></div></div>
<h3>Postup krok za krokem</h3>
<ol class="steps">
<li><b>Nastav PC ručně do sítě AP.</b> Ve Windows: Síťová připojení → Ethernet → Vlastnosti → Protokol IP verze 4 → Použít následující IP adresu. IP třeba <code>192.168.0.10</code> (cokoli od .1 do .253, jen ne .254), maska <code>255.255.255.0</code>. Bránu a DNS vyplňovat nemusíš.
<p class="why"><b>Proč?</b> PC mluví napřímo jen s adresami ze své sítě. S adresou 192.168.1.x by dotaz na 192.168.0.254 poslalo bráně (routeru) a ten o takové síti neví.</p>
<figure class="sf"><img src="sem/upcs/s6-ip-rucne.webp" width="691" height="783" alt="Ruční nastavení IPv4 ve Windows"><figcaption>Ruční IP ve Windows: poslední číslo adresy si zvolíš sám, maska 255.255.255.0.</figcaption></figure></li>
<li><b>Přihlas se do AP.</b> V prohlížeči otevři <code>http://192.168.0.254</code>, jméno i heslo <code>admin</code> (výrobní nastavení).</li>
<li><b>Operation Mode → Access Point → Save.</b> AP se může restartovat.
<figure class="sf"><img src="sem/upcs/s6-operation-ap.webp" width="627" height="308" alt="Volba režimu Access Point"><figcaption>Operation Mode: vybraný Access Point. Pod ním jsou ostatní režimy z tabulky výše.</figcaption></figure></li>
<li><b>DHCP → Disable → Save.</b>
<p class="why"><b>Proč?</b> V síti už adresy rozdává router. Kdyby je rozdával i AP, klient by dostal adresu od toho, kdo odpoví dřív. Od AP by dostal špatnou bránu (na obrázku <code>0.0.0.0</code>) a nešel by mu Internet.</p>
<figure class="sf"><img src="sem/upcs/s6-dhcp-vypnout.webp" width="630" height="347" alt="Vypnutí DHCP serveru na AP"><figcaption>DHCP Server: Disable. Rozsah 192.168.0.100 až 199 se pak nepoužije.</figcaption></figure></li>
<li><b>Wireless → nastav Wi-Fi.</b> <b>SSID</b> = název sítě, <b>Region</b> = Czech Republic, <b>Channel</b> = Auto (nebo volný kanál), <b>Mode</b> = 11bgn mixed, <b>Channel Width</b> = Auto. Zaškrtnuté Enable Wireless Radio a Enable SSID Broadcast.
<p class="why"><b>Proč?</b> Region hlídá, aby AP používal jen kanály a výkon povolené v ČR. Smíšený režim b/g/n pustí do sítě i starší zařízení. Na 2,4 GHz se nepřekrývají kanály 1, 6 a 11.</p>
<figure class="sf"><img src="sem/upcs/s6-wifi.webp" width="610" height="356" alt="Nastavení Wi-Fi v režimu Access Point"><figcaption>Wireless Settings: SSID „Moje_WiFi“, region Czech Republic, režim 11bgn mixed.</figcaption></figure></li>
<li><b>Wireless Security → WPA/WPA2-Personal.</b> Version WPA2-Personal, Encryption Automatic, heslo 8 až 63 znaků.
<p class="why"><b>Proč?</b> WPA2 šifruje provoz silnou šifrou AES. <b>WEP</b> jde prolomit za pár minut a standard 802.11n ho ani nepodporuje. <b>WPA2-Enterprise</b> ověřuje každého uživatele zvlášť přes server <b>RADIUS</b> (port 1812), to je řešení pro firmy.</p>
<figure class="sf"><img src="sem/upcs/s6-zabezpeceni.webp" width="857" height="842" alt="Nastavení zabezpečení Wi-Fi"><figcaption>Wireless Security: WPA2-Personal, pod ním WPA2-Enterprise (RADIUS) a nedoporučený WEP. Heslo je v obrázku zakryté.</figcaption></figure></li>
<li><b>Jen varianta a):</b> v záložce <b>Network</b> (LAN) změň IP adresu AP na volnou adresu ze sítě routeru a ulož. AP je od teď na nové adrese.</li>
<li><b>Vrať PC na automatickou IP</b> (Získat IP adresu ze serveru DHCP automaticky).
<p class="why"><b>Proč?</b> S ruční adresou 192.168.0.x by PC nemělo Internet, protože router je v jiné síti.</p></li>
<li><b>Vyzkoušej to.</b> Připoj se mobilem na nové SSID. Mobil musí dostat adresu <b>od routeru</b> (stejný rozsah jako drátová PC) a musí mu jít Internet.</li>
</ol>
<div class="warn"><b>Nejčastější chyby</b><ul>
<li>PC má pořád DHCP, a tak se na 192.168.0.254 nedostane. Nejdřív ruční IP.</li>
<li>Na AP zůstalo zapnuté DHCP. Část klientů pak dostane adresu 192.168.0.x a nemá Internet.</li>
<li>Po nastavení zůstane PC na ruční IP a „nejde Internet“.</li>
<li>Adresa AP ve variantě a) leží v rozsahu, který rozdává DHCP routeru. Router ji pak může přidělit i jinému zařízení a vznikne konflikt adres.</li>
</ul></div>
</div>

<div class="sc"><h2>3 · Nastavení AP jako Client</h2>
<p>Teď AP Wi-Fi nevysílá, ale <b>připojuje se</b> k cizí síti (v učebně <b>WiFi_LVA</b>) a Internet z ní pouští do kabelu. Za ním je switch se dvěma PC.</p>
<figure class="sf"><img src="sem/upcs/s6-schema-client.webp" width="480" height="486" alt="Schéma režimu Client v učebně"><figcaption>Router LVA rozdává DHCP, AP WiFi_LVA vysílá. Náš AP (DHCP vypnuté) se k němu připojí vzduchem (modrá čára) a kabelem vede síť do switche s PC. Heslo k WiFi_LVA je zakryté.</figcaption></figure>
<p>Varianty c) a d) jsou stejné jako u Access Pointu: adresa AP pro správu může být ze stejného rozsahu jako router LVA, nebo z jiného.</p>
<ol class="steps">
<li><b>PC ručně do sítě 192.168.0.x</b> a přihlášení na <code>192.168.0.254</code> (<code>admin</code> / <code>admin</code>), stejně jako výše.</li>
<li><b>Operation Mode → Client → Save.</b>
<figure class="sf"><img src="sem/upcs/s6-operation-client.webp" width="625" height="315" alt="Volba režimu Client"><figcaption>Operation Mode: Client, tedy „Wireless Adapter“ pro drátová zařízení.</figcaption></figure></li>
<li><b>DHCP vypnout</b>, protože adresy rozdává router LVA.</li>
<li><b>Wireless Settings – Client:</b> tlačítkem <b>Survey</b> vyhledej okolní sítě a vyber tu správnou. Doplní se <b>Wireless Name of Root AP</b> (SSID) a <b>MAC Address of Root AP</b>. Region Czech Republic.
<p class="why"><b>Proč MAC?</b> Podle MAC adresy se AP připojí přesně k vybranému vysílači, i kdyby v okolí bylo víc sítí se stejným jménem.</p>
<figure class="sf"><img src="sem/upcs/s6-client-ap.webp" width="584" height="355" alt="Nastavení nadřazeného AP v režimu Client"><figcaption>Root AP: název sítě a její MAC adresa. Tlačítko Survey hledá sítě v okolí.</figcaption></figure></li>
<li><b>Wireless Security:</b> nastav <b>stejné zabezpečení a heslo, jaké má nadřazená síť</b> (WPA/WPA2-Personal a heslo k WiFi_LVA).
<figure class="sf"><img src="sem/upcs/s6-client-heslo.webp" width="611" height="402" alt="Heslo k nadřazené síti"><figcaption>Zabezpečení klienta musí sedět s Root AP, jinak se nepřipojí. Heslo je zakryté.</figcaption></figure></li>
<li><b>Network (LAN):</b> dej AP novou IP adresu pro správu v síti, do které se připojuje: Type Static IP a k tomu IP adresa, maska a brána podle té sítě. Na obrázku je síť 10.20.30.x, router (brána) má 10.20.30.1 a AP dostal 10.20.30.2.
<p class="why"><b>Proč?</b> Po připojení bude AP součástí cizí sítě. S výrobní adresou 192.168.0.254 by na něj nikdo z té sítě nedosáhl.</p>
<figure class="sf"><img src="sem/upcs/s6-client-lan.webp" width="445" height="275" alt="Nastavení LAN adresy AP"><figcaption>LAN: statická IP 10.20.30.2, maska 255.255.255.0, brána 10.20.30.1.</figcaption></figure></li>
<li><b>PC vrátit na DHCP a vyzkoušet.</b> PC za switchem musí dostat adresu od routeru LVA a mít Internet. Kontrola: <code>ipconfig</code>, pak <code>ping</code> na bránu a na <code>8.8.8.8</code>.</li>
</ol>
<div class="warn"><b>Na co se může cvičící zeptat:</b> teorie říká, že Client je určený pro <b>jedno</b> zařízení na kabelu, ale ve schématu je za ním switch se dvěma PC. Pro celou síť za mostem je „učebnicově“ správně režim <b>Bridge with AP</b>. Tenhle rozdíl je dobré umět vysvětlit.</div>
</div>

<div class="sc def"><h2>Co umět vysvětlit</h2><ul>
<li>Rozdíl mezi režimy Access Point, Repeater, Client a Bridge with AP a kdy se který hodí.</li>
<li>Proč musí mít PC pro první připojení k AP ruční IP ze sítě 192.168.0.x.</li>
<li>Proč smí v síti běžet jen jeden DHCP server.</li>
<li>Výhody a nevýhody stejného a jiného rozsahu adres u AP.</li>
<li>Proč WPA2 a ne WEP a k čemu je WPA2-Enterprise se serverem RADIUS.</li>
</ul></div>
` },

  { n: 7, date: "3. 11.", kind: "Ukázka", title: "Moderní routery a Mikrotik",
    lead: "Wi-Fi 6 a 7, Mesh, QoS a VLAN. První kroky v RouterOS: Quick Set, vnitřní síť, DHCP a DNS.",
    html: `
<div class="sem-sum"><h2>V kostce</h2><ul>
<li>Tento týden byl <b>1. zápočtový test</b>, dokončení režimů Wi-Fi a teorie o moderních routerech.</li>
<li>Moderní router už jen nepřeposílá pakety: <b>Wi-Fi 6/6E/7</b>, <b>Mesh</b>, <b>beamforming</b>, chytré <b>QoS</b>, <b>VLAN</b> a <b>VPN</b>.</li>
<li>Mikrotik má systém <b>RouterOS</b> a spravuje se aplikací <b>WinBox</b> nebo webem <b>WebFig</b>. Rychlé nastavení je na stránce <b>Quick Set</b>.</li>
<li>Základní postup: venkovní připojení, vnitřní adresa a rozsah DHCP a nakonec <b>DNS pro klienty</b>.</li>
</ul></div>

<div class="sc"><h2>1 · Moderní koncepce routerů</h2>
<table class="lt"><tr><th>Technologie</th><th>Co přináší</th></tr>
<tr><td>Wi-Fi 6 / 6E <small>802.11ax</small></td><td><b>OFDMA</b> a <b>MU-MIMO</b> (pro příjem i odesílání): router obslouží hodně zařízení naráz. Verze 6E přidává čisté pásmo <b>6 GHz</b> s minimem rušení.</td></tr>
<tr><td>Wi-Fi 7 <small>802.11be</small></td><td>Kanál až <b>320 MHz</b>, modulace <b>4K-QAM</b> a <b>MLO</b> (Multi-Link Operation): zařízení vysílá přes 2,4, 5 i 6 GHz současně. Latence pod 5 ms a větší odolnost proti výpadkům.</td></tr>
<tr><td>Mesh</td><td>Víc spolupracujících uzlů místo jednoho routeru a <b>jedno SSID</b> pro celý dům. Díky <b>802.11k/v/r</b> přechází zařízení mezi uzly (roaming) bez výpadku.</td></tr>
<tr><td>Beamforming</td><td>Signál se směruje přímo k připojenému zařízení místo vysílání do celého prostoru.</td></tr>
<tr><td>QoS podle aplikací</td><td>Router pozná druh provozu (<b>DPI</b>, Deep Packet Inspection, a AI) a dá přednost hrám, hovorům a streamu před stahováním.</td></tr>
<tr><td>VLAN, VPN, firewall</td><td><b>VLAN</b> (IEEE 802.1Q) oddělí třeba IoT zařízení od počítačů. K tomu virtuální routery, IPv6, <b>SPI firewall</b> a VPN tunely (<b>WireGuard</b>, <b>OpenVPN</b>) pro bezpečný přístup zvenku.</td></tr>
<tr><td>Správa</td><td>Přes cloud nebo mobilní aplikaci, s automatickými aktualizacemi firmwaru kvůli bezpečnosti.</td></tr>
</table></div>

<div class="sc"><h2>2 · Mikrotik: RouterOS a WinBox</h2>
<p>Ve WinBoxu je vlevo menu a vpravo pracovní plocha. Na tyhle části narazíš pořád:</p>
<div class="grid2">
<div><b>Interfaces</b>: fyzické a virtuální porty (ethernet, VLAN, bridge, Wi-Fi).</div>
<div><b>IP</b>: Addresses, DHCP Server a Client, Firewall (filter, NAT, mangle), Routes, Pool.</div>
<div><b>Wireless / CAPsMAN</b>: Wi-Fi sítě, případně centrální správa víc AP.</div>
<div><b>System</b>: Users, Identity (jméno routeru), Clock, Packages, Backup a <b>Reset Configuration</b>.</div>
<div><b>Quick Set</b>: úvodní stránka se šablonami (Home AP, CPE, P2P Bridge, Router), vše podstatné na jednom místě.</div>
<div><b>New Terminal</b>: příkazová řádka, například <code>/ip address print</code>.</div>
</div>
<p>Na hlavní ploše vidíš zatížení procesoru (<b>CPU load</b>), volnou paměť, <b>Uptime</b> (dobu od restartu) a verzi RouterOS.</p>
<figure class="sf"><img src="sem/upcs/s7-quickset.webp" width="1200" height="645" alt="WinBox se stránkou Quick Set"><figcaption>WinBox, stránka Quick Set (Home AP Dual): vlevo menu, uprostřed Wi-Fi pro 2,4 a 5 GHz, vpravo Internet, Local Network, VPN a System.</figcaption></figure>
<div class="tip"><b>Tip:</b> WinBox najde router i podle <b>MAC adresy</b> (záložka Neighbors). Připojíš se tak i tehdy, když router a PC zrovna nejsou ve stejné IP síti.</div>
</div>

<div class="sc"><h2>3 · Postup základního nastavení</h2>
<ol class="steps">
<li><b>Internet (venkovní port).</b> V Quick Set nech <b>Address Acquisition</b> na <b>Automatic</b>: router si adresu vezme z DHCP učebny (na obrázku 192.168.1.166 s bránou 192.168.1.1). Zaškrtnutý <b>Firewall Router</b> chrání router zvenku.</li>
<li><b>Local Network (vnitřní síť).</b> Nastav <b>IP Address</b> routeru, například <code>10.10.10.1</code>, masku <code>255.255.255.0</code> (/24), zapni <b>DHCP Server</b> a nastav <b>DHCP Server Range</b> (10.10.10.10 až 10.10.10.20). Zaškrtni <b>NAT</b>.
<p class="why"><b>Proč NAT?</b> Síť 10.10.10.x zná jen tvůj router. Ven proto posílá pakety pod svou venkovní adresou a odpovědi pak vrací správnému PC uvnitř.</p>
<figure class="sf"><img src="sem/upcs/s7-quickset-lan.webp" width="630" height="416" alt="Quick Set: Internet a Local Network"><figcaption>Nahoře Internet (Automatic), dole Local Network: 10.10.10.1/24, DHCP 10.10.10.10 až 20, NAT a UPnP zapnuté.</figcaption></figure>
<div class="warn"><b>Pozor:</b> po změně vnitřní adresy ztratí PC spojení. Obnov adresu (<code>ipconfig /renew</code>) a připoj se znovu na novou adresu routeru.</div></li>
<li><b>DNS pro klienty.</b> Menu <b>IP → DHCP Server</b>, záložka <b>Networks</b>. Otevři síť 10.10.10.0/24, zkontroluj bránu 10.10.10.1 a vyplň <b>DNS Servers</b> (např. <code>8.8.8.8</code>).
<p class="why"><b>Proč?</b> Bez DNS dostane PC adresu i bránu a <code>ping 8.8.8.8</code> projde, ale stránky podle jména se neotevřou.</p>
<div class="sg">
<figure class="sf"><img src="sem/upcs/s7-menu-ip.webp" width="194" height="441" alt="Menu IP ve WinBoxu"><figcaption>Menu IP → DHCP Server.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s7-dhcp-networks.webp" width="350" height="257" alt="Záložka Networks DHCP serveru"><figcaption>Záložka Networks: síť 10.10.10.0/24, brána 10.10.10.1, DNS 8.8.8.8.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s7-dhcp-dns.webp" width="360" height="274" alt="Úprava DNS serveru pro DHCP"><figcaption>Detail sítě: Address, Gateway, Netmask a DNS Servers.</figcaption></figure>
</div></li>
</ol></div>

<div class="sc def"><h2>Co umět vysvětlit</h2><ul>
<li>Co přináší Wi-Fi 6/6E a Wi-Fi 7 (OFDMA, MU-MIMO, 6 GHz, 320 MHz, MLO).</li>
<li>Jak funguje Mesh a k čemu je roaming 802.11k/v/r.</li>
<li>Kde ve WinBoxu najdeš adresy, DHCP, firewall a reset.</li>
<li>Proč je potřeba NAT a proč klienti potřebují od DHCP i DNS.</li>
</ul></div>
` },

  { n: 8, date: "10. 11.", kind: "Samostatný projekt", title: "Řetěz sítí a kamera",
    lead: "Lavice za sebou, každá se svým routerem. Internet projde celou řadou a kamera z poslední lavice musí být vidět odevšad.",
    html: `
<div class="sem-sum"><h2>V kostce</h2><ul>
<li>Každá lavice (2 PC) je <b>samostatná síť</b> se svým routerem (ROUTER2).</li>
<li>Lavice tvoří <b>řetěz</b>: router 1. lavice bere Internet z routeru učebny (Router1, LVA), jeho vnitřní síť napájí venkovní port routeru 2. lavice a tak dál až k poslední.</li>
<li>V poslední lavici je <b>IP kamera</b> (nebo Arduino s web serverem). Musí být vidět ze všech lavic i ze sítě LVA, k tomu slouží <b>přesměrování portů</b> na každém routeru v řadě.</li>
<li>Bez spolupráce to nejde: sousedé si musí říct <b>bránu, masku, IP routeru a port kamery</b>.</li>
</ul></div>

<div class="sc"><h2>1 · Zadání a schéma</h2>
<figure class="sf"><img src="sem/upcs/s8-schema.webp" width="1200" height="449" alt="Schéma řetězu lavic"><figcaption>Router1 (LVA, 192.168.1.1) dává Internet první lavici. Každá lavice má router a dvě PC, poslední lavice navíc kameru. Veřejná IP učebny je zakrytá.</figcaption></figure>
<ol class="steps">
<li>Každý stůl (2 PC) zapoj přes vlastní router jako samostatnou síť.</li>
<li>Router 1. lavice má venkovní port v síti LVA. Jeho vnitřní port vede do venkovního portu routeru 2. lavice a tak dál až k poslední lavici.</li>
<li>V poslední lavici je kromě dvou PC i IP kamera. Její obraz musí jít otevřít ze všech lavic i ze sítě LVA.</li>
<li>Vyučující zkontroluje přístup ke kameře ze sítě LVA.</li>
</ol>
<div class="warn"><b>Pořadí je důležité:</b> dokud nemají Internet <b>všechny</b> lavice, nemá cenu nastavovat kameru. Každá síť dostává konektivitu ze sítě před ní, takže chyba u jedné lavice odřízne všechny za ní.</div>
</div>

<div class="sc"><h2>2 · Jak na to</h2>
<h3>Plán adres</h3>
<p>Každá lavice potřebuje <b>vlastní rozsah</b>, jiný než síť před ní. Router nemůže mít venku i uvnitř stejnou síť, nevěděl by, kterým portem paket poslat.</p>
<table class="lt"><tr><th>Lavice</th><th>Venkovní port routeru</th><th>Vnitřní síť (příklad)</th></tr>
<tr><td>1.</td><td>adresa ze sítě LVA 192.168.1.x</td><td>192.168.11.0/24, router .1</td></tr>
<tr><td>2.</td><td>adresa ze sítě 1. lavice</td><td>192.168.12.0/24, router .1</td></tr>
<tr><td>3.</td><td>adresa ze sítě 2. lavice</td><td>192.168.13.0/24, router .1</td></tr>
<tr><td>poslední</td><td>adresa ze sítě předposlední lavice</td><td>vlastní rozsah + kamera s pevnou IP</td></tr>
</table>
<ol class="steps">
<li><b>Internet do celé řady.</b> Každý router má venku adresu ze sítě lavice před ním a uvnitř svou síť s DHCP. Venkovní adresu je lepší mít <b>pevnou</b> (ručně, nebo rezervací v DHCP předchozího routeru), protože na ni pak míří přesměrování portů. Ověř <code>ping 8.8.8.8</code> a <code>tracert</code>: každý router v řadě je jeden skok navíc.</li>
<li><b>Kamera v poslední lavici.</b> Dej jí <b>pevnou IP</b> ze sítě poslední lavice a jako <b>bránu</b> router té lavice. Zjisti, na kterém <b>portu</b> má web (třeba 80).
<p class="why"><b>Proč brána?</b> Bez brány kamera dotaz z jiné sítě přijme, ale odpověď nemá kudy poslat zpátky.</p></li>
<li><b>Přesměrování portů od konce řady.</b> Router poslední lavice: venkovní port (třeba 8080) → IP kamery a její port. Router předposlední lavice: port 8080 → <b>venkovní adresa</b> routeru poslední lavice. Takhle postupně až k routeru 1. lavice, který port pošle do 2. lavice.</li>
<li><b>Kontrola.</b> Ze sítě LVA otevři <code>http://&lt;venkovní adresa routeru 1. lavice&gt;:8080</code>. Z lavice uprostřed řady otevři se stejným portem venkovní adresu routeru <b>následující</b> lavice (ta je ve tvé síti).</li>
</ol>
<div class="tip"><b>Proč to funguje:</b> každý router dělá <b>NAT</b>, takže zvenku je vidět jen jeho venkovní adresa. Přesměrování portu (<b>port forwarding</b>) je výjimka: „co přijde na tenhle port, pošli dovnitř na tuhle adresu“. V řetězu ji musí mít každý router, jinak dotaz skončí na prvním z nich.</div>
</div>

<div class="sc"><h2>3 · Arduino místo kamery</h2>
<p>Místo IP kamery jde použít <b>Arduino modul</b>, který běží jako malý web server. Na stránce ukazuje stav tlačítek a LED, svou MAC a IP adresu a adresu, ze které se na něj hlásíš. Jde na něm změnit <b>port</b>, na kterém web server běží, a to se vyplatí vyzkoušet.</p>
<div class="sg">
<figure class="sf"><img src="sem/upcs/s8-arduino.webp" width="954" height="581" alt="Arduino modul s displejem"><figcaption>Modul s LED, tlačítky a displejem, který ukazuje aktuální port 8091.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s8-arduino-web.webp" width="555" height="686" alt="Webová stránka Arduino ethernet testeru"><figcaption>Stránka modulu: adresa, ze které se hlásíš, aktuální port 8091 a volba nového portu.</figcaption></figure>
</div>
<div class="warn"><b>Po změně portu</b> (třeba z 80 na 8091) uprav přesměrování na routeru poslední lavice, ať míří na nový port. Pokud jste v celé řadě používali přímo port zařízení, mění se pravidlo na všech routerech.</div>
</div>

<div class="sc def"><h2>Co umět vysvětlit</h2><ul>
<li>Proč má každá lavice vlastní rozsah adres a proč se nesmí shodovat se sítí před ní.</li>
<li>Co dělá NAT a proč se ke kameře zvenku nedostaneš bez přesměrování portu.</li>
<li>Proč musí mít kamera pevnou IP a správnou bránu.</li>
<li>Nevýhody řetězu: vícenásobný NAT, víc skoků (vyšší zpoždění) a porucha jednoho routeru odřízne všechny za ním.</li>
</ul></div>
` },

  { n: 9, date: "18. 11.", kind: "Samostatná práce", title: "Mikrotik samostatně",
    lead: "Stálá adresa pro web server přes DHCP, statická venkovní adresa a přesměrování portu 8888 → 80.",
    html: `
<div class="sem-sum"><h2>V kostce</h2><ul>
<li>Nejdřív samostatně zopakuješ 7. týden: WAN z DHCP učebny, LAN z rozsahu <b>A</b> (10.x.x.x), DHCP rozdává <b>.50 až .60</b> i s bránou a DNS.</li>
<li><b>PC1 s web serverem</b> pak dostane vždy stejnou adresu (.100) díky <b>statickému lease</b> v DHCP.</li>
<li>Venkovní adresu routeru přepneš na <b>statickou 192.168.1.210 + číslo PC</b>.</li>
<li><b>Port mapping</b>: kdo v síti LVA otevře venkovní adresu routeru na portu <b>8888</b>, uvidí web z PC1 (port <b>80</b>).</li>
<li>Po předvedení router <b>resetuješ</b> do výchozího nastavení.</li>
</ul></div>

<div class="sc"><h2>1 · Schéma a adresy</h2>
<figure class="sf"><img src="sem/upcs/s9-schema.webp" width="1200" height="684" alt="Schéma sítě s Mikrotikem"><figcaption>Modře ohraničenou část zapojujete: Mikrotik (venku statická IP, uvnitř 10.X.X.1, DHCP + NAT + PAT), PC 1 s web serverem (stálá IP z DHCP) a PC 2 (dynamická IP z DHCP). Nad tím je router LVA 192.168.1.1.</figcaption></figure>
<table class="lt"><tr><th>Prvek</th><th>Adresa</th></tr>
<tr><td>Mikrotik venku (WAN)</td><td>192.168.1.210 + číslo PC, maska /24, brána 192.168.1.1</td></tr>
<tr><td>Mikrotik uvnitř (LAN)</td><td>10.X.X.1/24, X si zvolíš sám</td></tr>
<tr><td>Rozsah DHCP</td><td>10.X.X.50 až 10.X.X.60</td></tr>
<tr><td>PC1 (web server)</td><td>10.X.X.100, stálá adresa přes DHCP</td></tr>
<tr><td>PC2</td><td>dynamicky z rozsahu .50 až .60</td></tr>
</table>
<p class="why"><b>Proč +číslo PC?</b> Všechny skupiny jsou ve stejné síti LVA. Každá tak má jinou venkovní adresu a nedojde ke kolizi.</p>
</div>

<div class="sc"><h2>2 · Opakování ze 7. týdne</h2>
<ol class="steps">
<li><b>Quick Set → Internet:</b> Address Acquisition <b>Automatic</b> (adresa z DHCP učebny).</li>
<li><b>Quick Set → Local Network:</b> IP <code>10.X.X.1</code>, maska /24, DHCP Server zapnutý, DHCP Server Range <code>10.X.X.50-10.X.X.60</code>, NAT zapnutý.</li>
<li><b>IP → DHCP Server → Networks:</b> u sítě 10.X.X.0/24 zkontroluj <b>Gateway</b> 10.X.X.1 a vyplň <b>DNS Servers</b>.</li>
<li><b>Ověření:</b> PC2 dostane adresu z rozsahu .50 až .60 a jde mu Internet.</li>
</ol>
<p class="hint">Obrázky k těmto krokům jsou v semináři 7, postup je stejný.</p>
</div>

<div class="sc"><h2>3 · Stálá adresa pro web server</h2>
<p>PC1 si bude adresu dál brát z DHCP a na PC se nic ručně nenastavuje. Router mu ale dá <b>vždy stejnou</b>. Říká se tomu <b>statický lease</b> neboli rezervace.</p>
<ol class="steps">
<li><b>IP → DHCP Server → Leases.</b> Najdi řádek PC1 (podle MAC adresy). Písmeno <b>D</b> znamená dynamický lease.
<figure class="sf"><img src="sem/upcs/s9-leases.webp" width="408" height="243" alt="Seznam DHCP leases"><figcaption>Leases: PC dostal 10.10.10.19, vidíš i jeho MAC adresu.</figcaption></figure></li>
<li><b>Otevři lease a klikni na Make Static.</b>
<figure class="sf"><img src="sem/upcs/s9-make-static.webp" width="401" height="244" alt="Tlačítko Make Static"><figcaption>Detail lease, vpravo tlačítko Make Static.</figcaption></figure></li>
<li><b>Otevři lease znovu a přepiš Address</b> na <code>10.X.X.100</code>, potvrď OK.
<p class="why"><b>Proč .100?</b> Adresa leží mimo rozsah .50 až .60, takže ji DHCP nikdy nedá nikomu jinému.</p>
<figure class="sf"><img src="sem/upcs/s9-lease-adresa.webp" width="323" height="314" alt="Úprava adresy statického lease"><figcaption>Pole Address: sem napíšeš novou stálou adresu.</figcaption></figure></li>
<li><b>Na PC1 obnov adresu:</b> v příkazovém řádku <code>ipconfig /renew</code> (případně nejdřív <code>ipconfig /release</code>). Musí se objevit nová adresa.
<figure class="sf"><img src="sem/upcs/s9-ipconfig.webp" width="777" height="341" alt="Výpis příkazu ipconfig"><figcaption>ipconfig: PC má 10.10.10.100, masku 255.255.255.0 a bránu 10.10.10.1.</figcaption></figure></li>
</ol></div>

<div class="sc"><h2>4 · Statická venkovní adresa a port mapping</h2>
<ol class="steps">
<li><b>Quick Set → Internet → Static:</b> IP <code>192.168.1.210 + číslo PC</code>, Netmask <code>255.255.255.0</code>, Gateway <code>192.168.1.1</code>.
<p class="why"><b>Proč statická?</b> Na venkovní adresu míří lidé ze sítě LVA. Z DHCP by se mohla změnit a odkaz by přestal fungovat.</p></li>
<li><b>Quick Set → Port Mapping → New</b> a vyplň pravidlo: Description <code>web</code>, Protocol <b>tcp</b>, Port <code>8888</code>, To Address <code>10.X.X.100</code>, To Port <code>80</code>.
<div class="sg">
<figure class="sf"><img src="sem/upcs/s9-port-mapping.webp" width="406" height="312" alt="Prázdné okno Port Mapping"><figcaption>Okno Port Mapping, zatím bez pravidel.</figcaption></figure>
<figure class="sf"><img src="sem/upcs/s9-nove-pravidlo.webp" width="308" height="250" alt="Nové pravidlo Port Mapping"><figcaption>Pravidlo 8888 → 10.10.10.100:80, protokol tcp.</figcaption></figure>
</div>
<p class="why"><b>Proč venku 8888 a uvnitř 80?</b> Router má jednu venkovní adresu. Různými venkovními porty na ni můžeš „pověsit“ víc serverů zevnitř. Překladu portů se říká <b>PAT</b>.</p></li>
<li><b>Vyzkoušej z jiného PC v síti LVA</b> (ne zpoza svého Mikrotiku): <code>http://192.168.1.2xx:8888</code>. Musí se načíst web z PC1.</li>
<li><b>Předveď to cvičícímu</b> a pak router resetuj: <b>System → Reset Configuration</b> (nebo tlačítko v Quick Set) a <b>počkej</b>, než znovu naběhne.</li>
</ol>
<div class="warn"><b>Když web nejde</b><ul>
<li>Na PC1 web server neběží, nebo ho blokuje <b>Windows firewall</b> (port 80).</li>
<li>Pravidlo míří na jinou adresu, než PC1 opravdu má. Zkontroluj <code>ipconfig</code>.</li>
<li>Zkoušíš to zevnitř vlastní sítě přes venkovní adresu. To spousta routerů neumí (chybí tzv. hairpin NAT), zkoušej ze sítě LVA.</li>
<li>Venkovní adresa koliduje s jinou skupinou: použij opravdu 210 + svoje číslo PC.</li>
</ul></div>
</div>

<div class="sc def"><h2>Co umět vysvětlit</h2><ul>
<li>Rozdíl mezi dynamickou adresou, statickým lease a ručně nastavenou IP.</li>
<li>Proč musí být statický lease mimo rozsah DHCP.</li>
<li>Co je NAT a co PAT (port mapping) a proč může být venku jiný port než uvnitř.</li>
<li>Proč má mít router se zveřejněnou službou statickou venkovní adresu.</li>
</ul></div>
` },

  { n: 10, date: "27. 11.", kind: "Hodnocené cvičení", title: "Praktické úlohy s obhajobou",
    lead: "Tři úlohy bez návodu: síť připojená přes Wi-Fi s firewallem, Wi-Fi pro hosty a pro firmu, oddělená síť pro kameru.",
    html: `
<div class="sem-sum"><h2>V kostce</h2><ul>
<li>Skupiny po 2 až 3 lidech splní <b>aspoň 2 ze 3 úloh</b>. Žádné návody, jen zadání.</li>
<li>Každou úlohu po zapojení <b>slovně obhájíte</b>: o co jde, jaké principy sítě využívá a jaké má řešení klady a zápory.</li>
<li>Hodnotí se znalosti <b>všech</b> členů skupiny, ne jen toho, kdo klikal.</li>
<li>Po obhajobě komponenty resetujete a jdete na další úlohu.</li>
<li>Venkovní adresy jsou vždy <b>192.168.1.210 + číslo počítače</b>, aby se skupiny nepraly o stejnou IP.</li>
</ul></div>
<div class="tip"><b>Jak s tím pracovat:</b> u každé úlohy je možný postup poskládaný z předchozích seminářů a body k obhajobě. Je to příprava, při cvičení záleží na tom, jaké komponenty dostanete.</div>

<div class="sc"><h2>Úloha 1 · Síť připojená přes Wi-Fi</h2>
<p class="task"><b>Zadání:</b> připojte se bezdrátově k přípojnému bodu <b>WiFi_LVA</b> (heslo řekne cvičící) a vytvořte novou vlastní lokální síť. Ve WAN části máte IP 192.168.1.210 + číslo počítače.<br><b>Úkol 1:</b> zvolte správné komponenty a postavte síť (LAN s adresami „A“).<br><b>Úkol 2:</b> nastavte vzdálenou konfiguraci nové sítě a zablokujte Facebook v době vašeho cvičení.</p>
<h3>Úkol 1: komponenty a zapojení</h3>
<ul>
<li><b>Varianta A (semináře 6 a 9):</b> TP-Link AP v režimu <b>Client</b> se připojí k WiFi_LVA a kabelem vede síť do <b>WAN portu Mikrotiku</b>. Mikrotik je router: WAN statická 192.168.1.210 + číslo PC, LAN <code>10.X.X.1/24</code>, DHCP a NAT. PC jsou kabelem v LAN portech.</li>
<li><b>Varianta B:</b> Mikrotik s Wi-Fi se k WiFi_LVA připojí sám. V Quick Set je k tomu režim <b>CPE</b>, kde Wi-Fi slouží jako venkovní připojení.</li>
<li>Adresy „A“ jsou privátní rozsah třídy A, tedy <code>10.0.0.0/8</code> (třeba síť 10.5.5.0/24).</li>
</ul>
<p class="why"><b>Proč nestačí AP v režimu Access Point?</b> Ten Wi-Fi vysílá, ale k cizí Wi-Fi se nepřipojí. Na příjem cizí Wi-Fi potřebuješ klienta a na vlastní síť router s NAT a DHCP.</p>
<h3>Úkol 2a: vzdálená konfigurace</h3>
<ul>
<li>Výchozí firewall Mikrotiku zahazuje přístup na router z WAN. V <b>IP → Firewall → Filter Rules</b> přidej pravidlo <b>accept</b> v řetězci <b>input</b> pro adresy <code>192.168.1.0/24</code> a port WinBoxu <b>8291</b> (případně WebFig, port 80). Pravidlo přesuň <b>nad</b> pravidlo, které zahazuje.</li>
<li>Kdo smí router spravovat, omezíš i v <b>IP → Services</b> (pole Available From).</li>
<li>Má-li jít spravovat i zařízení uvnitř (třeba AP), přidej pro něj přesměrování portu, stejně jako u web serveru v 9. semináři.</li>
<li>Nezapomeň změnit výchozí heslo uživatele admin.</li>
</ul>
<h3>Úkol 2b: blokace Facebooku podle času</h3>
<ul>
<li><b>IP → Firewall → Filter Rules → New</b>: Chain <b>forward</b>, Action <b>drop</b> (nebo reject).</li>
<li>Co blokovat: v záložce Advanced pole <b>TLS Host</b> <code>*facebook.com</code>, které pozná web podle jména i přes HTTPS. Druhá možnost je <b>Address List</b> s doménou facebook.com a pravidlo s Dst. Address List.</li>
<li>Kdy: v záložce Extra pole <b>Time</b>, čas a dny vašeho cvičení.</li>
<li>Router musí mít <b>správný čas</b> (System → Clock, případně SNTP Client), jinak se pravidlo zapne jindy.</li>
<li>Vyzkoušej to: Facebook se nenačte, ostatní weby ano.</li>
</ul>
<div class="def"><h3>K obhajobě</h3><ul>
<li><b>Princip:</b> klient převádí Wi-Fi na kabel, router odděluje vlastní síť (NAT, DHCP) a firewall filtruje provoz.</li>
<li><b>Klady:</b> síť i tam, kam nevede kabel. Blokace na routeru platí pro všechna zařízení v síti.</li>
<li><b>Zápory:</b> Wi-Fi spoj je pomalejší a citlivý na rušení. Blokace podle jména jde obejít (VPN, jiný DNS) a Facebook používá mnoho adres a domén.</li>
</ul></div>
</div>

<div class="sc"><h2>Úloha 2 · Wi-Fi pro hosty a pro firmu</h2>
<p class="task"><b>Zadání:</b> vlastní lokální síť (komponenty podle výběru, aspoň 2 PC), WAN se statickou IP 192.168.1.210 + číslo počítače.<br><b>Úkol 1:</b> přípojný bod pro konferenční sál s jednoduchým zabezpečením pro hosty.<br><b>Úkol 2:</b> druhý přípojný bod jen pro firemní PC, s nejvyšším zabezpečením a jen pro vybrané MAC adresy.</p>
<h3>Základ</h3>
<p>Mikrotik jako router (WAN statická, LAN 10.X.X.1/24, DHCP, NAT) a PC v LAN. Přípojné body: Wi-Fi Mikrotiku nebo TP-Link AP v režimu Access Point (DHCP vypnuté, viz seminář 6).</p>
<h3>Úkol 1: hosté</h3>
<ul>
<li>Samostatné <b>SSID pro hosty</b> (třeba Konference) s jednoduchým heslem WPA2-Personal, které jde napsat na tabuli.</li>
<li>Hosté mají být <b>oddělení od firemní sítě</b>: v Quick Set Mikrotiku je k tomu <b>Guest Wireless Network</b>, u TP-Link režim <b>Multi-SSID</b> (každé SSID jinam).</li>
</ul>
<h3>Úkol 2: firma</h3>
<ul>
<li>Druhé SSID s <b>WPA2</b> (AES) a dlouhým silným heslem. Ještě vyšší úroveň je <b>WPA2-Enterprise</b> s ověřením přes RADIUS, pokud je server k dispozici.</li>
<li><b>Filtr MAC adres:</b> Mikrotik <b>Wireless → Access List</b> (povolit vybrané MAC a u rozhraní vypnout Default Authenticate), v Quick Set zaškrtnout <b>Use Access List (ACL)</b>. TP-Link: Wireless MAC Filtering, povolit jen uvedené.</li>
<li>MAC adresu PC zjistíš příkazem <code>ipconfig /all</code> (Fyzická adresa) nebo v Leases na routeru.</li>
</ul>
<div class="def"><h3>K obhajobě</h3><ul>
<li><b>Princip:</b> každá skupina uživatelů má vlastní SSID a vlastní pravidla. Hosté nevidí do firemní sítě.</li>
<li><b>Klady:</b> hosté mají Internet bez rizika pro firmu a firemní síť je pro cizí zařízení zavřená.</li>
<li><b>Zápory:</b> MAC filtr sám o sobě je slabý, MAC adresu jde odposlechnout a podvrhnout, proto vždy spolu s WPA2. Skryté SSID není zabezpečení. Seznam MAC se musí ručně udržovat.</li>
</ul></div>
</div>

<div class="sc"><h2>Úloha 3 · Oddělená síť pro kameru a server</h2>
<p class="task"><b>Zadání:</b> vlastní lokální síť (aspoň 2 PC), WAN se statickou IP 192.168.1.210 + číslo počítače.<br><b>Úkol 1:</b> v nové síti vytvořte druhou síť jen pro IP kameru (port viz kamera) a PC s web serverem.<br><b>Úkol 2:</b> zajistěte přístup na kameru, web server a vzdálenou správu vytvořených sítí z jakékoli adresy 192.168.1.X.</p>
<h3>Úkol 1: druhá síť</h3>
<ul>
<li><b>Varianta A, router za routerem</b> (jako řetěz v semináři 8): druhý router má WAN v první síti a uvnitř vlastní rozsah, třeba 10.20.20.0/24. Kamera a web PC jsou za ním.</li>
<li><b>Varianta B, jeden Mikrotik se dvěma sítěmi:</b> jeden port (např. ether5) vyjmi z bridge (<b>Bridge → Ports</b>), dej mu vlastní adresu v <b>IP → Addresses</b> (např. 10.20.20.1/24) a přidej ho do Interface List LAN. Kamera a web PC dostanou adresy z této sítě s bránou 10.20.20.1.</li>
<li>Kamera a web server mají mít <b>pevné adresy</b> (ručně nebo statickým lease), protože na ně budou mířit přesměrování portů.</li>
</ul>
<h3>Úkol 2: přístup ze sítě 192.168.1.X</h3>
<ul>
<li>Na routeru s WAN přidej port mapping pro každou službu s jiným venkovním portem, například <b>8080 → kamera</b> (její port) a <b>8888 → web server:80</b>.</li>
<li>Ve variantě A je potřeba přesměrování na obou routerech za sebou, stejně jako v řetězu lavic.</li>
<li>Vzdálená správa: povol WinBox nebo WebFig z 192.168.1.0/24 (pravidlo input, viz úloha 1). Pro správu druhého routeru přidej další přesměrovaný port.</li>
<li>Zapiš si tabulku <b>venkovní port → adresa:port</b>, při obhajobě se bude hodit.</li>
</ul>
<div class="def"><h3>K obhajobě</h3><ul>
<li><b>Princip:</b> segmentace sítě. Každá síť má vlastní rozsah a provoz mezi nimi jde přes router. Služby zvenku zpřístupní PAT (port mapping).</li>
<li><b>Klady:</b> kamera a server jsou oddělené od běžných PC. Kdo je napadne, nedostane se rovnou k ostatním.</li>
<li><b>Zápory:</b> složitější správa a víc pravidel. Router za routerem znamená dvojitý NAT. Každý zveřejněný port je možný vstup pro útočníka, proto silná hesla a jen nezbytné porty.</li>
</ul></div>
</div>

<div class="sc"><h2>Tahák: kde co v Mikrotiku najdeš</h2>
<table class="lt"><tr><th>Co chceš</th><th>Kde to je ve WinBoxu</th></tr>
<tr><td>Venkovní adresa (WAN)</td><td>Quick Set → Internet (Static, Automatic, PPPoE)</td></tr>
<tr><td>Vnitřní adresa a rozsah DHCP</td><td>Quick Set → Local Network</td></tr>
<tr><td>DNS pro klienty</td><td>IP → DHCP Server → Networks</td></tr>
<tr><td>Stálá adresa zařízení</td><td>IP → DHCP Server → Leases → Make Static</td></tr>
<tr><td>Přesměrování portu</td><td>Quick Set → Port Mapping (pravidla dst-nat v IP → Firewall → NAT)</td></tr>
<tr><td>Pravidla firewallu</td><td>IP → Firewall → Filter Rules</td></tr>
<tr><td>Kdo smí router spravovat</td><td>IP → Services (Available From)</td></tr>
<tr><td>Wi-Fi, heslo, hosté</td><td>Quick Set → Wireless, Guest Wireless Network</td></tr>
<tr><td>Filtr MAC adres</td><td>Wireless → Access List</td></tr>
<tr><td>Porty a sítě</td><td>Bridge → Ports, IP → Addresses</td></tr>
<tr><td>Čas pro pravidla</td><td>System → Clock, SNTP Client</td></tr>
<tr><td>Výchozí nastavení</td><td>System → Reset Configuration</td></tr>
</table></div>

<div class="sc def"><h2>Jak obhajobu podat</h2><ul>
<li>Začni <b>schématem</b>: ukaž, co je kde zapojené a jaké to má adresy.</li>
<li>Řekni <b>princip</b>: které služby jsi použil (DHCP, NAT, PAT, firewall, režim Wi-Fi) a proč.</li>
<li><b>Předveď</b> výsledek: ping, otevřená stránka, kamera, zablokovaný web.</li>
<li>Řekni <b>klady a zápory</b> a jak by šlo řešení zlepšit.</li>
<li>Každý ve skupině musí umět vysvětlit kteroukoli část.</li>
</ul></div>
` },
  ],
});
