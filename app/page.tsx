'use client'

import { useState } from 'react'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [station, setStation] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [story, setStory] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [registrationCount, setRegistrationCount] = useState(127) // 初期値

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // TODO: 後でバックエンドに送信
    console.log({ email, station, timeSlot, story })

    // 仮の処理：カウントアップして完了表示
    setRegistrationCount(prev => prev + 1)
    setIsSubmitted(true)

    // フォームをリセット
    setTimeout(() => {
      setEmail('')
      setStation('')
      setTimeSlot('')
      setStory('')
    }, 100)
  }

  const shareOnTwitter = () => {
    const text = '朝のトイレ渋滞、もう諦めない。toiletGO - 駅トイレ問題を解決するサービスが始まります！'
    const url = typeof window !== 'undefined' ? window.location.href : ''
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
  }

  const shareOnLine = () => {
    const text = '朝のトイレ渋滞、もう諦めない。toiletGO'
    const url = typeof window !== 'undefined' ? window.location.href : ''
    window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🚽</span>
            <h1 className="text-2xl font-bold text-blue-600">toiletGO</h1>
          </div>
          <a
            href="#register"
            className="relative inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>事前登録</span>
            <span className="text-xl">→</span>
          </a>
        </div>
      </header>

      {/* ヒーローセクション */}
      <section className="relative max-w-6xl mx-auto px-4 py-20 md:py-32 text-center overflow-hidden">
        {/* 背景装飾 */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="mb-8 animate-fade-in">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            2025年春 サービス開始予定
          </span>
        </div>

        <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-8 leading-tight animate-fade-in-up">
          朝のトイレ渋滞、<br />もう諦めない。
        </h2>

        <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
          駅のトイレが使えない。<br />
          お腹が弱くて、毎朝が不安。<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-bold">
            そんなあなたの悩みを、toiletGOが解決します。
          </span>
        </p>

        <div className="relative inline-block animate-fade-in-up animation-delay-400">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
          <div className="relative bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
            <p className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
              {registrationCount}
              <span className="text-3xl">人</span>
            </p>
            <p className="text-gray-600 font-semibold">
              がすでに事前登録しています
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: both;
        }
      `}</style>

      {/* イチくんのストーリーセクション */}
      <section className="bg-gradient-to-b from-green-50 to-blue-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full mb-4">
              よわさの森 presents
            </span>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              おなかキュルキュルのイチくん
            </h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🦦</div>
                <p className="text-gray-600 italic">よわさの森の奥のほう...</p>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  イタチのイチくんが住んでいました。<br />
                  でも、イチくんはおなかがとっても弱くて遠くに出かけるのがこわいのです。
                </p>

                <p className="text-center italic text-gray-600">
                  「大丈夫かな？おなかがキュルキュルしたら、、、」
                </p>

                <p>いつもドキドキしながら森を歩きます。</p>

                <p>
                  ある日、森の仲間たちが言いました。<br />
                  「丘の上にきらきらひかる木があるんだ！いっしょに見に行こう！」
                </p>

                <p>イチくんはうれしいけれど、やっぱり不安です。</p>

                <p>
                  よわさの森の奥のほうでぽんたやドンくんはそんなイチくんを見て<br />
                  やさしくほほえみました。
                </p>

                <p className="text-center italic text-blue-600 font-semibold text-lg">
                  「大丈夫だよ。途中で休める場所もあるし、<br />
                  もしおなかが痛くなったらすぐ戻ってもいいし」
                </p>

                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg my-6">
                  <p className="font-semibold text-green-900 mb-2">
                    おなかが痛くなるのは怖いこと。<br />
                    でも同時に体の声に気づける力でもあります。
                  </p>
                  <p className="text-green-800">
                    無理しないで慎重になれるから<br />
                    森の冒険も完全に楽しめます。
                  </p>
                </div>

                <p>イチくんはゆっくり、少しずつ歩き出しました。</p>

                <p>
                  丘の上にたどり着くと、朝の光が森をきらきら染めていました。
                </p>

                <p className="text-center text-xl font-bold text-gray-900 mt-6">
                  「こわくてもいいんだ。<br />
                  だれかと一緒なら少しずつ遠くへ行けるんだな」
                </p>

                <p className="text-center text-lg text-purple-600 font-semibold">
                  そして、キュルキュルなおなかも<br />
                  ちょっと誇らしい気持ちに変わったのでした。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-8 text-center">
            <p className="text-2xl font-bold text-gray-900 mb-4">
              「人は強さで尊敬され、弱さで愛される」
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              toiletGOは、イチくんのように<br />
              「おなかが弱い」という弱さを抱えながらも<br />
              安心して冒険できる世界を作ります。
            </p>
            <p className="text-gray-600">
              途中で休める場所（トイレネットワーク）と<br />
              一緒に歩く仲間（コミュニティ）がいれば、<br />
              あなたもきっと遠くへ行けます。
            </p>
          </div>
        </div>
      </section>

      {/* 問題セクション */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            こんな経験、ありませんか？
          </h3>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">😰</div>
              <h4 className="font-bold text-lg mb-2">駅のトイレが大混雑</h4>
              <p className="text-gray-600 text-sm">
                朝のラッシュ時、駅のトイレは長蛇の列。間に合わないかもしれない不安。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">😖</div>
              <h4 className="font-bold text-lg mb-2">お腹が弱くて毎日が不安</h4>
              <p className="text-gray-600 text-sm">
                紙パンツに頼る日々。でも本当は普通に生活したい。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">😣</div>
              <h4 className="font-bold text-lg mb-2">近くに使えるトイレがない</h4>
              <p className="text-gray-600 text-sm">
                コンビニは買い物客専用。カフェは入りづらい。どこに行けばいいの？
              </p>
            </div>
          </div>

          <div className="bg-white border-l-4 border-blue-500 p-6 rounded-lg shadow-sm">
            <p className="text-gray-700 mb-4 leading-relaxed">
              私自身、お腹が弱く、紙パンツに頼っていた時期がありました。<br />
              毎朝の通勤が恐怖で、駅のトイレに間に合わないかもしれないという不安。<br />
              <strong className="text-blue-600">同じ悩みを持つあなたを、もう一人にはしたくない。</strong>
            </p>
            <p className="text-right text-gray-600 font-semibold">
              - toiletGO 開発者より
            </p>
          </div>
        </div>
      </section>

      {/* ソリューションセクション */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            toiletGOの仕組み
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
              <div className="text-5xl mb-4">🏪</div>
              <h4 className="font-bold text-xl mb-3">隠れトイレネットワーク</h4>
              <p className="text-gray-700 leading-relaxed">
                駅周辺の飲食店と提携。お店のトイレをサブスク会員が利用できる仕組みです。
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl">
              <div className="text-5xl mb-4">⏱️</div>
              <h4 className="font-bold text-xl mb-3">リアルタイム空き状況</h4>
              <p className="text-gray-700 leading-relaxed">
                どのトイレが今使えるのか、アプリで一目瞭然。迷わず最短ルートへ。
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl">
              <div className="text-5xl mb-4">💰</div>
              <h4 className="font-bold text-xl mb-3">月額1,500円</h4>
              <p className="text-gray-700 leading-relaxed">
                毎日の安心を、1日わずか50円で。提携店での割引特典も予定。
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl">
              <div className="text-5xl mb-4">🤝</div>
              <h4 className="font-bold text-xl mb-3">お店も嬉しい</h4>
              <p className="text-gray-700 leading-relaxed">
                新規顧客の獲得、イメージアップ、継続的なコミュニケーション。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* コミュニティセクション */}
      <section className="bg-gradient-to-b from-pink-50 to-purple-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block bg-purple-100 text-purple-800 text-sm font-semibold px-4 py-2 rounded-full mb-4">
              将来の構想
            </span>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              一人じゃない。<br />仲間がいる。
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              toiletGOは、トイレネットワークだけじゃない。<br />
              同じ悩みを持つ仲間と繋がる、コミュニティでもありたい。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-md border-2 border-purple-100">
              <div className="text-4xl mb-4">💬</div>
              <h4 className="font-bold text-lg mb-3">苦労話を共有</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                「駅のトイレで困った経験」「紙パンツに頼っていた日々」。あなたの経験が誰かの励みになる。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border-2 border-purple-100">
              <div className="text-4xl mb-4">📝</div>
              <h4 className="font-bold text-lg mb-3">排泄日記</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                「うんろぐ」のような日記機能。自分の体調管理にも、情報共有にも。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border-2 border-purple-100">
              <div className="text-4xl mb-4">💊</div>
              <h4 className="font-bold text-lg mb-3">お役立ち情報</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                ストッパなどの薬、対処法、おすすめグッズ。みんなで知恵を共有しあおう。
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-purple-500">
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              「お腹が弱いこと」を恥ずかしいと思わなくていい。<br />
              みんな同じ悩みを抱えている。<br />
              <strong className="text-purple-600">ここは、あなたの居場所です。</strong>
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
                🫂
              </div>
              <p className="text-gray-600 font-semibold">
                安心して話せるコミュニティを作ります
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ロードマップセクション */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            実現へのロードマップ
          </h3>

          <div className="space-y-6">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                Phase 1
              </div>
              <div className="flex-1 bg-blue-50 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2 text-blue-900">
                  トイレネットワーク構築
                </h4>
                <p className="text-gray-700 mb-3">
                  吉祥寺駅・西国分寺駅周辺の飲食店と提携。リアルタイム空き状況機能を実装。
                </p>
                <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  2025年春 - 夏
                </span>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                Phase 2
              </div>
              <div className="flex-1 bg-purple-50 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2 text-purple-900">
                  コミュニティ機能追加
                </h4>
                <p className="text-gray-700 mb-3">
                  苦労話の共有、排泄日記（うんろぐ機能）、お役立ち情報のシェア機能を実装。
                </p>
                <span className="inline-block bg-purple-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  2025年秋 - 冬
                </span>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                Phase 3
              </div>
              <div className="flex-1 bg-green-50 p-6 rounded-xl">
                <h4 className="font-bold text-xl mb-2 text-green-900">
                  主要駅への展開
                </h4>
                <p className="text-gray-700 mb-3">
                  東京・大阪・名古屋などの主要駅への展開。医療機関との連携。
                </p>
                <span className="inline-block bg-green-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  2026年
                </span>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                Phase 4
              </div>
              <div className="flex-1 bg-orange-50 p-6 rounded-xl border-2 border-orange-200">
                <h4 className="font-bold text-xl mb-2 text-orange-900">
                  P2Pトイレシェア
                </h4>
                <p className="text-gray-700 mb-3">
                  個人宅・家族間でのトイレシェアリング。「あきっぱ」のような助け合いモデル。<br />
                  <strong className="text-orange-800">困った時は助け合おう。</strong>全国に広がる、弱さで繋がるネットワーク。
                </p>
                <div className="bg-white p-4 rounded-lg mb-3">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    💡 「近くに住むママ友の家」「ご近所さん同士」など、<br />
                    顔の見える関係での助け合いから始まります。<br />
                    トイレで繋がることで、地域コミュニティが生まれます。
                  </p>
                </div>
                <span className="inline-block bg-orange-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  2027年以降
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-green-50 to-orange-50 p-8 rounded-xl">
            <h4 className="text-2xl font-bold text-center mb-4 text-gray-900">
              弱さで繋がる、助け合いの社会へ
            </h4>
            <p className="text-center text-gray-700 leading-relaxed mb-4">
              toiletGOは、単なるトイレ検索アプリではありません。<br />
              <strong className="text-blue-600">「人は弱さで愛される」</strong>という理念のもと、<br />
              お腹が弱いという弱さを通して、助け合える社会を作ります。
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-center text-sm text-gray-600">
              <div>
                <div className="text-2xl mb-2">🏪</div>
                <p>企業との提携</p>
              </div>
              <div>
                <div className="text-2xl mb-2">🫂</div>
                <p>コミュニティ</p>
              </div>
              <div>
                <div className="text-2xl mb-2">🤝</div>
                <p>個人間シェア</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg leading-relaxed">
              <strong className="text-blue-600">あなたの事前登録が、このビジョンを現実にします。</strong><br />
              一緒に、お腹が弱い人も安心して生活できる世界を作りましょう。
            </p>
          </div>
        </div>
      </section>

      {/* 事前登録フォーム */}
      <section id="register" className="bg-blue-600 py-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              事前登録で、お店を動かそう
            </h3>
            <p className="text-blue-100 leading-relaxed">
              あなたの登録が、お店の参加を後押しします。<br />
              吉祥寺駅・西国分寺駅で1000人が集まれば、お店も動き始めます。
            </p>
          </div>

          {isSubmitted && (
            <div className="bg-white border-4 border-green-400 rounded-xl p-6 mb-6 text-center animate-bounce">
              <div className="text-5xl mb-3">🎉</div>
              <p className="text-xl font-bold text-gray-900 mb-2">
                登録ありがとうございます！
              </p>
              <p className="text-gray-700">
                あなたが{registrationCount}人目の登録者です
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8">
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                メールアドレス <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                よく使う駅 <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={station}
                onChange={(e) => setStation(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="">選択してください</option>
                <option value="吉祥寺駅">吉祥寺駅</option>
                <option value="西国分寺駅">西国分寺駅</option>
                <option value="その他">その他</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                よく利用する時間帯 <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="">選択してください</option>
                <option value="朝（7:00-10:00）">朝（7:00-10:00）</option>
                <option value="昼（10:00-15:00）">昼（10:00-15:00）</option>
                <option value="夕方（15:00-19:00）">夕方（15:00-19:00）</option>
                <option value="夜（19:00-22:00）">夜（19:00-22:00）</option>
              </select>
            </div>

            <div className="mb-6 bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <label className="block text-gray-700 font-semibold mb-2">
                あなたの苦労話を教えてください（任意）
              </label>
              <p className="text-sm text-gray-600 mb-3">
                「駅のトイレで困った経験」「紙パンツに頼っていた日々」など。あなたの経験が、同じ悩みを持つ誰かの励みになります。
              </p>
              <textarea
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                rows={4}
                placeholder="例：朝の通勤で駅のトイレが使えず、遅刻しそうになったことがあります..."
              />
              <p className="text-xs text-gray-500 mt-2">
                💡 初期コンテンツとして、サービス開始時に掲載させていただく場合があります（匿名）
              </p>
            </div>

            <button
              type="submit"
              className="group relative w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-5 px-6 rounded-xl text-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-2xl overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity"></span>
              <span className="relative flex items-center justify-center gap-3">
                <span className="text-2xl animate-bounce">🚀</span>
                <span>事前登録する（無料）</span>
              </span>
            </button>

            <p className="text-gray-600 text-sm text-center mt-4">
              ※ サービス開始時にお知らせメールをお送りします
            </p>
          </form>
        </div>
      </section>

      {/* SNSシェアセクション */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">
            このサービスを広めてください
          </h3>
          <p className="text-gray-700 mb-8">
            同じ悩みを持つ仲間に教えてあげてください。<br />
            登録者が増えれば増えるほど、実現が近づきます。
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={shareOnTwitter}
              className="bg-blue-400 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center gap-2"
            >
              <span>𝕏</span>
              Xでシェア
            </button>

            <button
              onClick={shareOnLine}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center gap-2"
            >
              <span>📱</span>
              LINEでシェア
            </button>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-4xl">🚽</span>
              <h2 className="text-2xl font-bold">toiletGO</h2>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              お腹が弱い人も、安心して外出できる世界へ。
            </p>

            <div className="bg-gray-800 rounded-xl p-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-3xl">🌳</span>
                <p className="text-lg font-semibold text-green-400">よわさの森プロジェクト</p>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                toiletGOは「よわさの森」絵本シリーズから生まれました。<br />
                <strong className="text-white">「人は強さで尊敬され、弱さで愛される」</strong><br />
                この理念のもと、弱さで繋がる社会を創ります。
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-gray-500">
                <span>🐻 こわがりグマ</span>
                <span>🐿️ 忘れん坊のリス</span>
                <span>🦦 おなかキュルキュルのイチくん</span>
                <span>...他10以上のキャラクター</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 text-center">
            <p className="text-gray-500 text-sm mb-2">
              © 2025 toiletGO × よわさの森. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              弱さで愛される世界を、一緒に作りましょう。
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
