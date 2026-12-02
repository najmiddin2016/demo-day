import style from "./Main.module.css";
import { FaHtml5, FaCss3Alt, FaJs, FaFigma, FaReact,} from "react-icons/fa";
import { SiTailwindcss, SiAntdesign,SiMui } from "react-icons/si";

const Main = () => {
  return (
    <div className={style.main}>
      <section className={style.section}>
        <h2>Men haqimda</h2>

        <p>
          Men Najmiddin Ravshanbekov veb dasturchisiman. Yoshim 18 da, Andijon viloyati Oltinko'l tumanida
          tug'ilganman. Qiziqarli, ko'p funksionallika ega bo'lgan va kuchli dizaynga ega bo'lgan dasturlar
          yaratishga qiziqaman.
        </p>
        <p>
          Mening vazifam veb saytni foydalanuvchilarga qulay, sayt dizayni foydalanuvchilarga jalb qiluvchi
          lekin ayni paytda tezkor bo'lishini taminlashdir va saytni moslashuvchan kodlar bilan yaratishdir!
          Mening maqsadim veb sayt foydalanuvchilariga barcha qismlarini intuitiv va qulay bo'lishga harakat
          qilishga qaratilgan. Agar sizga men yaratgan loyihalarim qiziq bo'lsa Loyihalar sahifasiga tashrif
          buyurishingiz mumkin :)
        </p>
        <button>Bog'lanish</button>
      </section>

      <section className={style.section}>
        <h2>Asbob-uskunalar</h2>

        <div className={style.list}>
          <div className={style.card}><FaHtml5 color="#e34f26" /></div>
          <div className={style.card}><FaCss3Alt color="#1572b6" /></div>
          <div className={style.card}><FaJs color="#f7df1e" /></div>
          <div className={style.card}><FaFigma color="#f24e1e" /></div>
          <div className={style.card}><FaReact color="#61dafb" /></div>
          <div className={style.card}><SiTailwindcss color="#38bdf8" /></div>
          <div className={style.card}><SiAntdesign color="#1890ff" /></div>
          <div className={style.card}><SiMui color="#1890ff" /></div>
        </div>
      </section>

      <section className={style.section}>
        <h2>Men nimalar qila olaman</h2>
        <div className={style.line} />
        <div className={style.list}>
          <div className={style.serviceCard}>
            <div>
              <h3>Seo</h3>
              <p>Qidiruv tizimining natijalarida sayt reytingini yaxshilash</p>
            </div>
          </div>

          <div className={style.serviceCard}>
            <div>
              <h3>Dizayn</h3>
              <p>Kuchli dizayn va kichik detallargacha e'tibor berish</p>
            </div>
          </div>

          <div className={style.serviceCard}>
            <div>
              <h3>Sifat</h3>
              <p>Yuqori darajada saytlarni sifatli ishlab chiqish</p>
            </div>
          </div>

          <div className={style.serviceCard}>
            <div>
              <h3>Tezkorlik</h3>
              <p>Qisqa muddat ichida tezkor sayt ishlab chiqish</p>
            </div>
          </div>
        </div>
      </section>

      <section className={style.section}>
        <h2>Mijozlar</h2>
        <div className={style.list}>
          <div className={style.clientCard}>qanday dur firma</div>
          <div className={style.clientCard}>qanday dur firma</div>
        </div>
      </section>
    </div>
  );
};

export default Main;
