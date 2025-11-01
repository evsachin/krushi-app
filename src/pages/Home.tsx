import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
 const [clients, setClients] = useState([
    { id: 1, name: "रमेश पाटील", city: "पुणे" },
    { id: 2, name: "सुनिता देशमुख", city: "सातारा" },
    { id: 3, name: "विजय कुलकर्णी", city: "कोल्हापूर" }
  ])
  const [employees, setEmployees] = useState([
    { id: 1, name: "प्रकाश जाधव", city: "पुणे" },
    { id: 2, name: "अनिता शिंदे", city: "नाशिक" },
    { id: 3, name: "संदीप मोरे", city: "औरंगाबाद" }
  ])
  const [awards, setAwards] = useState([
    { id: 1, title: "उत्कृष्ट कृषी सेवा पुरस्कार", year: "2023" },
    { id: 2, title: "शाश्वत शेती सन्मान", year: "2022" },
    { id: 3, title: "राज्यस्तरीय कृषी नवोपक्रम पुरस्कार", year: "2021" }
  ])

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCw0LTRzNCwyIDQgNGMwIDItMiA0LTQgNHMtNC0yLTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="text-6xl mb-4 animate-bounce">🌾</div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-lg">
              शेतकरी बहुउद्देशीय कृषी विकास संस्था
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto leading-relaxed">
              शेतकऱ्यांच्या सर्वांगीण प्रगतीसाठी स्थापन झालेली संस्था
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <Badge className="bg-white text-green-700 hover:bg-green-50 px-4 py-2 text-base">
                🌱 हरित भविष्य
              </Badge>
              <Badge className="bg-white text-green-700 hover:bg-green-50 px-4 py-2 text-base">
                ♻️ शाश्वत विकास
              </Badge>
              <Badge className="bg-white text-green-700 hover:bg-green-50 px-4 py-2 text-base">
                💪 आत्मनिर्भरता
              </Badge>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="rgb(236 253 245)"/>
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Mission Card */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur overflow-hidden">
          <CardContent className="p-8">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                <b className="text-green-700">आधुनिक शेती</b>, <b className="text-green-700">तंत्रज्ञान</b>,
                <b className="text-green-700"> प्रशिक्षण</b> आणि <b className="text-green-700">विपणन</b> या माध्यमांतून 
                ग्रामीण भागात समृद्धी निर्माण करणे हा आमचा ध्यास आहे.
              </p>
              <p className="mt-6 text-xl text-green-800 italic font-semibold border-l-4 border-green-500 pl-4 py-2">
                "शेतीतून स्वावलंबन, स्वावलंबनातून विकास आणि विकासातून हरित भारत."
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Vision & Goals Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transition-shadow">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl text-green-800 flex items-center gap-3">
                <span className="text-3xl">🌿</span>
                <span>दृष्टी (Vision)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                प्रत्येक शेतकरी हा आत्मनिर्भर, शिक्षित आणि तंत्रज्ञानसाक्षर व्हावा — हीच आमची दृष्टी.
                आधुनिक साधनसंपत्ती आणि ज्ञान वापरून ग्रामीण भारताचा दर्जा उंचावणे व "शेतकरी ते उद्योजक"
                हा प्रवास सुलभ करणे हे आमचे ध्येय आहे.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-xl transition-shadow">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl text-green-800 flex items-center gap-3">
                <span className="text-3xl">🎯</span>
                <span>उद्दिष्टे</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-700">
                {[
                  "शेतकऱ्यांना योग्य दरात विक्रीसाठी बाजारपेठ उपलब्ध करून देणे",
                  "शाश्वत शेतीसाठी पर्यावरणपूरक पद्धतींचा प्रसार करणे",
                  "प्रशिक्षण, मार्गदर्शन आणि आधुनिक तंत्रज्ञानाचा वापर वाढवणे",
                  "स्थानिक उत्पादनांना राष्ट्रीय स्तरावर ओळख मिळवून देणे",
                  "कृषी क्षेत्रातील महिलांना व युवांना प्रोत्साहन देणे"
                ].map((goal, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Products */}
        <Card className="shadow-lg border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="text-3xl">🧺</span>
              आमची उत्पादने
            </h2>
          </div>
          <CardContent className="p-8">
            <p className="text-gray-700 text-lg leading-relaxed">
              आम्ही सेंद्रिय खतं, नैसर्गिक बियाणं, शाश्वत शेतीसाठी साधने आणि प्रशिक्षण साहित्य पुरवतो.
              प्रत्येक उत्पादन हे गुणवत्तेवर आधारित असून, शेतकऱ्यांच्या उत्पन्नवाढीला गती देण्यासाठी डिझाइन केलेले आहे.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {[
                { icon: "🌱", title: "सेंद्रिय खतं" },
                { icon: "🌾", title: "नैसर्गिक बियाणं" },
                { icon: "🛠️", title: "आधुनिक साधने" }
              ].map((item, i) => (
                <div key={i} className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition-colors">
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-green-800">{item.title}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Videos */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">🎥</span>
            <h2 className="text-3xl font-bold text-green-800">प्रेरणादायी व्हिडिओ</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {["5qap5aO4i9A", "dQw4w9WgXcQ"].map((id) => (
              <div key={id} className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <iframe
                  className="w-full h-64"
                  src={`https://www.youtube.com/embed/${id}`}
                  title={id}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </section>

        {/* Images */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">📸</span>
            <h2 className="text-3xl font-bold text-green-800">छायाचित्रे</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "https://images.unsplash.com/photo-1500937386664-56f3d7b31a2e?q=80&w=1200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1516733874624-6c9f2e5c07c0?q=80&w=1200&auto=format&fit=crop",
            ].map((src, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl shadow-lg">
                <img
                  src={src}
                  alt={`farm${i}`}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Community Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="shadow-lg border-0 bg-blue-50 hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl text-blue-800 flex items-center gap-2">
                <span className="text-2xl">👨‍🌾</span>
                आमचे ग्राहक
              </CardTitle>
            </CardHeader>
            <CardContent>
              {clients.length === 0 ? (
                <p className="text-gray-600 text-center py-4">अद्याप ग्राहक नोंदी नाहीत</p>
              ) : (
                <ul className="space-y-2">
                  {clients.map((c) => (
                    <li key={c.id} className="bg-white p-3 rounded-lg">
                      <div className="font-medium text-blue-900">{c.name}</div>
                      <div className="text-sm text-gray-600">{c.city}</div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-purple-50 hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl text-purple-800 flex items-center gap-2">
                <span className="text-2xl">👩‍🌾</span>
                आमचे कर्मचारी
              </CardTitle>
            </CardHeader>
            <CardContent>
              {employees.length === 0 ? (
                <p className="text-gray-600 text-center py-4">अद्याप कर्मचारी नोंदी नाहीत</p>
              ) : (
                <ul className="space-y-2">
                  {employees.map((e) => (
                    <li key={e.id} className="bg-white p-3 rounded-lg">
                      <div className="font-medium text-purple-900">{e.name}</div>
                      <div className="text-sm text-gray-600">{e.city}</div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-yellow-50 hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl text-yellow-800 flex items-center gap-2">
                <span className="text-2xl">🏆</span>
                पुरस्कार
              </CardTitle>
            </CardHeader>
            <CardContent>
              {awards.length === 0 ? (
                <p className="text-gray-600 text-center py-4">अद्याप पुरस्कार नोंदी नाहीत</p>
              ) : (
                <ul className="space-y-2">
                  {awards.map((a) => (
                    <li key={a.id} className="bg-white p-3 rounded-lg">
                      <div className="font-medium text-yellow-900">{a.title}</div>
                      <div className="text-sm text-gray-600">{a.year}</div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="shadow-xl border-0 bg-gradient-to-br from-green-600 to-teal-600 text-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl flex items-center gap-3">
              <span className="text-3xl">💡</span>
              शेतीसाठी उपयुक्त टिप्स
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "दर हंगामाआधी माती परीक्षण करा — योग्य खत वापरासाठी हे महत्त्वाचे आहे",
                "पाण्याचा वापर कमी करण्यासाठी ठिबक सिंचन पद्धती वापरा",
                "सेंद्रिय खतांचा वापर केल्याने जमिनीची सुपीकता वाढते",
                "शेतातील अवशेष जाळू नका — त्याचा वापर कंपोस्टमध्ये करा",
                "शेतीमधील खर्च आणि उत्पन्न नोंद ठेवणे शाश्वततेसाठी उपयुक्त ठरते"
              ].map((tip, i) => (
                <div key={i} className="bg-white/10 backdrop-blur p-4 rounded-lg hover:bg-white/20 transition-colors">
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-300 font-bold text-xl">{i + 1}.</span>
                    <span className="leading-relaxed">{tip}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-800 to-emerald-900 text-white mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <div className="text-5xl mb-4">🌾</div>
          <p className="text-xl font-semibold mb-2">शेतकरी बहुउद्देशीय कृषी विकास संस्था</p>
          <p className="text-green-200">शेतीतून स्वावलंबन | स्वावलंबनातून विकास | विकासातून हरित भारत</p>
        </div>
      </footer>
    </main>
  )
}