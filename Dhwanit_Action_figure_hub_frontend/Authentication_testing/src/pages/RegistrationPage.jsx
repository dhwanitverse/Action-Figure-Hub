import React, { useState } from 'react';

const RegistrationPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .section {
          position: relative;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          transition: background-color 0.5s ease;
        }

        .signin-bg {
          background-color: rgb(39, 36, 39);
        }

        .signup-bg {
          background-color: rgb(208, 116, 231);
        }

        .container {
          position: relative;
          width: 800px;
          height: 500px;
          background: #fff;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          border-radius: 10px;
          display: flex;
          transition: width 0.3s ease;
        }

        .user {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          display: flex;
          transition: 0.5s ease;
          overflow: hidden;
        }

        .imgBx {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          transition: 0.5s ease;
        }

        .imgBx img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s ease;
        }

        .formBx {
          position: absolute;
          top: 0;
          width: 100%;
          height: 100%;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
          transition: 0.5s ease;
          flex-direction: column;
          overflow: auto;
        }

        form {
          width: 100%;
        }

        form h2 {
          font-size: 18px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          text-align: center;
          margin-bottom: 10px;
          color: #555;
        }

        form input {
          width: 100%;
          padding: 10px;
          background: #f5f5f5;
          color: #333;
          border: none;
          outline: none;
          margin: 8px 0;
          font-size: 14px;
          font-weight: 300;
          border-radius: 4px;
        }

        form input[type='submit'] {
          max-width: 100px;
          background: #677eff;
          color: #fff;
          cursor: pointer;
          font-weight: 500;
          border: none;
          transition: background 0.3s ease, transform 0.2s ease;
          border-radius: 4px;
        }

        form input[type='submit']:hover {
          background: #4e65ff;
          transform: scale(1.05);
        }

        .signup {
          margin-top: 20px;
          font-size: 12px;
          letter-spacing: 1px;
          color: #555;
          text-transform: uppercase;
          font-weight: 300;
          text-align: center;
        }

        .signup a {
          font-weight: 600;
          text-decoration: none;
          color: #677eff;
          cursor: pointer;
        }

        /* Positioning for Sign In and Sign Up forms */
        .signinBx {
          left: 0;
          z-index: 2;
        }

        .signinBx .formBx {
          left: 0;
        }

        .signinBx .imgBx {
          left: 0;
          width: 50%;
        }

        .signupBx {
          left: 50%;
          z-index: 1;
        }

        .signupBx .formBx {
          left: 0;
          width: 50%;
        }

        .signupBx .imgBx {
          left: -50%;
          width: 50%;
        }

        /* When active, slide the containers */
        .container.active .signinBx {
          left: -50%;
          z-index: 1;
        }

        .container.active .signinBx .formBx {
          left: 100%;
        }

        .container.active .signinBx .imgBx {
          left: 100%;
        }

        .container.active .signupBx {
          left: 0;
          z-index: 2;
        }

        .container.active .signupBx .formBx {
          left: 0;
          width: 50%;
        }

        .container.active .signupBx .imgBx {
          left: 0;
          width: 50%;
        }

        /* Responsive styles */
        @media (max-width: 991px) {
          .container {
            width: 90vw;
            max-width: 400px;
            height: 500px;
            position: relative;
            overflow: hidden;
            border-radius: 10px;
          }

          .user {
            position: absolute;
            width: 100%;
            height: 100%;
          }

          .imgBx {
            width: 50%;
            height: 100%;
            position: absolute;
            top: 0;
            overflow: hidden;
            transition: 0.5s ease;
          }

          .formBx {
            width: 50%;
            height: 100%;
            position: absolute;
            top: 0;
            background: #fff;
            padding: 40px 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            overflow-y: auto;
            transition: 0.5s ease;
          }

          /* Positions for Sign In */
          .signinBx {
            left: 0;
            z-index: 2;
          }

          .signinBx .formBx {
            left: 0;
          }

          .signinBx .imgBx {
            left: 0;
          }

          /* Positions for Sign Up */
          .signupBx {
            left: 50%;
            z-index: 1;
          }

          .signupBx .formBx {
            left: 0;
          }

          .signupBx .imgBx {
            left: -50%;
          }

          /* When active (Sign Up active) */
          .container.active .signinBx {
            left: -50%;
            z-index: 1;
          }

          .container.active .signinBx .formBx {
            left: 100%;
          }

          .container.active .signinBx .imgBx {
            left: 100%;
          }

          .container.active .signupBx {
            left: 0;
            z-index: 2;
          }

          .container.active .signupBx .formBx {
            left: 0;
          }

          .container.active .signupBx .imgBx {
            left: 0;
          }
        }
      `}</style>

      <section className={`section ${isSignUp ? 'signup-bg' : 'signin-bg'}`}>
        <div className={`container ${isSignUp ? 'active' : ''}`}>
          {/* Sign In */}
          <div className="user signinBx">
            <div className="imgBx">
              <img
                src="https://wallpapers.com/images/featured/goku-black-iphone-tjqm4xxvspc8atf9.jpg"
                alt="Sign In"
              />
            </div>
            <div className="formBx">
              <form onSubmit={(e) => e.preventDefault()}>
                <h2>Sign In</h2>
                <input type="text" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <input type="submit" value="Login" />
                <p className="signup">
                  Don't have an account? <a onClick={toggleForm}>Sign Up</a>
                </p>
              </form>
            </div>
          </div>

          {/* Sign Up */}
          <div className="user signupBx">
            <div className="formBx">
              <form onSubmit={(e) => e.preventDefault()}>
                <h2>Create an account</h2>
                <input type="text" placeholder="Username" />
                <input type="email" placeholder="Email Address" />
                <input type="password" placeholder="Create Password" />
                <input type="password" placeholder="Confirm Password" />
                <input type="submit" value="Sign Up" />
                <p className="signup">
                  Already have an account? <a onClick={toggleForm}>Sign In</a>
                </p>
              </form>
            </div>
            <div className="imgBx">
              <img
                src="https://i.pinimg.com/736x/24/31/fa/2431fa009886b1c1878d16216c6d5bdd.jpg"
                alt="Sign Up"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RegistrationPage;
