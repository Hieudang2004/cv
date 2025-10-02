import React from "react";
import "./App.css"; // file css của bạn
import { FaFacebook, FaInstagram, FaMoon, FaBars, FaRegFolderOpen, FaArrowLeft } from "react-icons/fa";
import myPhoto from "./assets/hiu.jpg";

const Portfolio = () => {
  return (
    <>
      {/* header design */}
      <header className="header">
        <a href="#" className="logo">
          Profile.
        </a>

        <nav className="navbar">
          <a href="#home" className="active">
            TRANG CHỦ
          </a>
          <a href="#about">GIỚI THIỆU</a>
          <a href="#services">DỰ ÁN</a>
          <a href="#contact">LIÊN HỆ</a>
        </nav>

        <div className="moon">
          <FaMoon size="20px" />
        </div>
        <div className="bars">
          <FaBars size="20px" color="#333"/>
        </div>
      </header>

      {/* home section */}
      <section className="home" id="home">
        <div className="home-content">
          <h3>Xin chào👋, Tôi là</h3>
          <h1>DANG DUY HIEU</h1>
          <p>
            Mình là <strong>Hiếu</strong>, một lập trình viên đam mê công nghệ web và không ngừng học hỏi
            để nâng cao kỹ năng. Với nền tảng về <strong>HTML, CSS, JavaScript</strong> và đặc biệt là
            <strong> React.js</strong>, mình mong muốn tạo ra những sản phẩm web hiện đại, tối ưu và
            thân thiện với người dùng.
          </p>
          <p>
            Mục tiêu của mình không chỉ là viết code, mà còn là mang đến những trải nghiệm số
            trực quan, dễ sử dụng và có giá trị thực tế.
          </p>

          <div className="social-media">
            <a href="https://www.facebook.com/login/device-based/regular/login/?login_attempt=1&lwv=100" target="_blank" rel="noopener noreferrer">
              <FaFacebook size={40} color="#1877F2" />
              <i className="bx bxl-facebook"></i>
            </a>
            <a href="https://www.instagram.com/dd_hieu_04/" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={40} color="#E4405F" style={{ margin: "1px" }} />
            </a>
          </div>

          <a href="/cv.pdf" download="DangDuyHieu-CV.pdf" className="btn">
            Download CV
          </a>
        </div>

        <div className="profession-container">
          <div className="profession-box">
            <div className="profession" style={{ "--i": 0 }}>
              <i className="bx bx-code-alt"></i>
              <h3>Web Developer</h3>
            </div>
            <div className="profession" style={{ "--i": 1 }}>
              <i className="bx bx-camera"></i>
              <h3>Photographer</h3>
            </div>
            <div className="profession" style={{ "--i": 2 }}>
              <i className="bx bx-palette"></i>
              <h3>Web Designer</h3>
            </div>
            <div className="profession" style={{ "--i": 3 }}>
              <i className="bx bx-video-recording"></i>
              <h3>Videographer</h3>
            </div>

            <div className="circle"></div>
          </div>

          <div className="overlay"></div>
        </div>

        <div className="home-img">
          <img src={myPhoto} alt="" style={{ width: "350px", height: "auto" }} />
        </div>
      </section>

      {/* about section */}
      <section className="about" id="about">
        <div className="about-img">
          <img src="images/about.png" alt="" />
        </div>

        <div className="about-content">
          <h2 className="heading">
            Giới thiệu về <span>Tôi</span>
          </h2>
          <h3>
            Xin chào, chào mừng bạn đến với website của mình!
            Mình là Hiếu, một lập trình viên web đam mê học hỏi những công nghệ mới và thích giải quyết vấn đề thông qua lập trình.
          </h3>
          {/* 🆕 Thông tin cá nhân */}
          <div className="about-section">
            <div className="personal-info">
              <ul>
                <strong>Họ và tên:</strong> Đặng Duy Hiếu<br></br>
                <strong>Ngày sinh:</strong> 13/12/2004<br></br>
                <strong>Giới tính:</strong> Nam<br></br>
                <strong>Số điện thoại:</strong> 0901 234 567<br></br>
                <strong>Email:</strong> dangduyhieu2004@gmail.com<br></br>
                <strong>Địa chỉ:</strong> TP. Huế
              </ul>
            </div>
            <div className="personal-hobbies">
              <h2>Sở thích</h2>
              <ul>
                🎨 Thiết kế giao diện<br></br>
                🎧 Nghe nhạc Lo-fi<br></br>
                📚 Đọc sách công nghệ
              </ul>
            </div>
          </div>
          <p>
            Đây là blog cá nhân của mình, nơi mình chia sẻ những chủ đề về phát triển web mà mình quan tâm và truyền cảm hứng cho mình trong quá trình làm việc.
          </p>
          <p>
            Cảm ơn bạn đã ghé thăm website và dành thời gian tìm hiểu về mình.
            Mình hy vọng bạn sẽ thích các bài viết trên blog và tìm thấy những thông tin hữu ích cho hành trình học tập và phát triển của mình.
          </p>
        </div>
      </section>

      {/* services */}
      <section className="services" id="services">
        <h2 className="heading">
          <span>Dự Án</span>
        </h2>

        <div className="services-container">
          <div className="services-box">
            <div className="service-icons">
              <i className="bx bx-code-alt"></i>
              <h3>HTML</h3>
              <FaRegFolderOpen size={80} className="service-icon" />
            </div>
            <a href="#" className="btn">Xem Thêm</a>
          </div>

          <div className="services-box">
            <div className="service-icons">
              <i className="bx bx-code-alt"></i>
              <h3>JavaScript</h3>
              <FaRegFolderOpen size={80} className="service-icon" />
            </div>
            <a href="#" className="btn">
              Xem Thêm
            </a>
          </div>
          <div className="services-box">
            <div className="service-icons">
              <i className="bx bx-code-alt"></i>
              <h3>Python</h3>
              <FaRegFolderOpen size={80} className="service-icon" />
            </div>
            <a href="#" className="btn">
              Xem Thêm
            </a>
          </div>
          <div className="services-box">
            <div className="service-icons">
              <i className="bx bx-code-alt"></i>
              <h3>PHP</h3>
              <FaRegFolderOpen size={80} className="service-icon" />
            </div>
            <a href="#" className="btn">
              Xem Thêm
            </a>
          </div>
        </div>
      </section>


      {/* contact */}
      <section className="contact" id="contact">
        <h2 className="heading">
          Liên hệ với <span>Tôi!</span>
        </h2>

        <form>
          <div className="input-box">
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
          </div>
          <div className="input-box">
            <input type="number" placeholder="Mobile Number" />
            <input type="text" placeholder="Email Subject" />
          </div>
          <textarea cols="30" rows="7" placeholder="Your Message"></textarea>
          <input type="submit" value="Send Message" className="btn" />
        </form>
      </section>

      {/* footer */}
      <footer className="footer">
        <div className="footer-text">
          <p>Copyright &copy; 2025 | Dang Duy Hieu.</p>
        </div>

        <div className="footer-iconTop">
          <a href="#home">
            <i className="bx bx-up-arrow-alt">
               <FaArrowLeft /> Trang chủ
            </i>
          </a>
        </div>
      </footer>
    </>
  );
};

export default Portfolio;
