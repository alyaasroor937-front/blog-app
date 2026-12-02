import { Link } from "react-router-dom";
import data from "../data/posts.json";

function About() {
  const authors = [];
  data.posts.forEach((post) => {
    if (!authors.find((a) => a.name === post.author.name)) {
      authors.push(post.author);
    }
  });

  const values = [
    { icon: "🎯", title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
    { icon: "⚡", title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
    { icon: "🤝", title: "المجتمع", text: "تعلم مع آلاف المصورين" },
    { icon: "🔄", title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
  ];

  return (
    <div>
      <section className="hero">
        <span className="badge">من نحن</span>
        <h1>
          مهمتنا هي <span className="yellow">الإعلام والإلهام</span>
        </h1>
        <p>
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
          ونصائح عملية لمساعدة المصورين على تنمية مهاراتهم.
        </p>
      </section>

      <section className="stats">
        <div className="stat"><strong>+2 مليون</strong><span>قارئ شهرياً</span></div>
        <div className="stat"><strong>+500</strong><span>مقالة منشورة</span></div>
        <div className="stat"><strong>+50</strong><span>كاتب خبير</span></div>
        <div className="stat"><strong>+15</strong><span>تصنيف</span></div>
      </section>

      <section>
        <h2 className="center-title">قيمنا</h2>
        <p className="center-sub">المبادئ التي توجه كل ما نقوم بإنشائه</p>
        <div className="values">
          {values.map((v) => (
            <div className="value" key={v.title}>
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="center">
          <span className="badge">فريقنا</span>
        </div>
        <h2 className="center-title">تعرف على كتابنا</h2>
        <p className="center-sub">
          فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
        </p>
        <div className="team">
          {authors.map((a) => (
            <div className="member" key={a.name}>
              <img src={a.avatar} alt={a.name} />
              <h3>{a.name}</h3>
              <span>{a.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
        <p>
          نحب أن نسمع منك، سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
          أو تريد فقط إلقاء التحية.
        </p>
        <div className="hero-btns">
          <a href="#" className="btn-dark">تواصل معنا</a>
          <Link to="/blog" className="btn-outline-light">تصفح المقالات</Link>
        </div>
      </section>
    </div>
  );
}

export default About;