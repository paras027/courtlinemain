import React from 'react'

const PaymentSucess = () => {
  return (
    <div className="payment-failed-container">
      <div className="content">
        <div className="icon-container">
          <div className="error-icon">
            <span className="x-mark">✓</span>
          </div>
        </div>
        <h1 className="title">TRANSACTION SUCCESSFUL!</h1>
        <p className="subtitle">
          for more details or queries <a href="https://wa.me/917889162885?text=Hi,%20I%20have%20a%20query%20about%20my%20successful%20transaction." target="_blank" rel="noopener noreferrer" className="contact-link">contact us</a>
        </p>
      </div>
      
      <style jsx>{`
        .payment-failed-container {
          min-height: 100vh;
          background-image: url('./paymentBackground.png');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .payment-failed-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
          transform: translateX(-100%);
          animation: shine 3s infinite;
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        

        
        .icon-container {
          margin-bottom: 20px;
        }
        
        .error-icon {
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        
        .x-mark {
          color: #22c55e;
          font-size: 40px;
          font-weight: bold;
        }
        
        .title {
          color: white;
          font-size: 2.5rem;
          font-weight: bold;
          margin: 20px 0 10px 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          letter-spacing: 2px;
        }
        
        .subtitle {
          color: rgba(255,255,255,0.9);
          font-size: 1rem;
          margin: 0;
        }
        
        .contact-link {
          color: #60a5fa;
          text-decoration: underline;
          transition: color 0.3s ease;
        }
        
        .contact-link:hover {
          color: white;
        }
        
        .content {
          text-align: center;
          z-index: 2;
          padding: 20px;
          max-width: 90%;
        }
        
        @media (max-width: 1024px) {
          .title {
            font-size: 2.2rem;
          }
        }
        
        @media (max-width: 768px) {
          .content {
            padding: 15px;
          }
          
          .title {
            font-size: 1.8rem;
            letter-spacing: 1px;
          }
          
          .error-icon {
            width: 70px;
            height: 70px;
          }
          
          .x-mark {
            font-size: 35px;
          }
          
          .subtitle {
            font-size: 0.9rem;
          }
        }
        
        @media (max-width: 480px) {
          .content {
            padding: 10px;
          }
          
          .title {
            font-size: 1.5rem;
            margin: 15px 0 8px 0;
          }
          
          .error-icon {
            width: 60px;
            height: 60px;
          }
          
          .x-mark {
            font-size: 30px;
          }
          
          .subtitle {
            font-size: 0.85rem;
            line-height: 1.4;
          }
          
          .icon-container {
            margin-bottom: 15px;
          }
        }
        
        @media (max-width: 320px) {
          .title {
            font-size: 1.3rem;
          }
          
          .error-icon {
            width: 50px;
            height: 50px;
          }
          
          .x-mark {
            font-size: 25px;
          }
          
          .subtitle {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  )
}

export default PaymentSucess