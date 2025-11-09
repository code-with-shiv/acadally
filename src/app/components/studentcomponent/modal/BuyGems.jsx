import React from "react";
import Image from "next/image";
import Gem from "../../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../../public/images/studentimg/CoinFrame.svg";
import { createPortal } from "react-dom";

const BuyGems = ({
  isOpen,
  handleOverlayClick,
  gemCount,
  handleGemChange,
  buyStatus,
  buyMoreGems,
  remainingCoinsStatus,
  setGemCount,
  handleBuyGemsFromCoins,
}) => {
  if (!isOpen) return null;

  return (
    createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }} onClick={handleOverlayClick}>
      <div className="popup-box" onClick={e => e.stopPropagation()}>
        <div className="popup-header buygem">
          <h2>Cost of a Gem</h2>
          <div className="gem-cost-section">
            <div className="gem-info">
              <Image src={Gem} alt="Gem" width={35} height={35} />
              <span className="text">1 gem</span>
            </div>
            <div className="equals">=</div>
            <div className="coin-info">
              <Image src={CoinFrame} alt="Coins" width={50} height={50} />
              <span className="text">50 coins</span>
            </div>
          </div>
        </div>
        <div className="popup-body" style={{ margin: "20px 0px" }}>
          <div className="gem-purchase-section">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
                paddingBottom: "20px",
                borderBottom: "1px solid #EDEDED",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "18px",
                  fontWeight: "800",
                  color: "#5E5E5E",
                }}
              >
                <Image src={Gem} alt="Gems" width={30} height={30} />
                Buy gem(s)
              </label>
              <div className="gem-counter">
                <button onClick={() => handleGemChange(-1)}>-</button>
                <span>{gemCount}</span>
                <button onClick={() => handleGemChange(1)}>+</button>
              </div>
            </div>
            {buyStatus ? (
              <>
                <p
                  style={{
                    color: "#383838",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  The cost of these {gemCount} gems equals {gemCount * 50} discovery points.
                </p>
                <p style={{ color: "#949494", fontSize: "14px" }}>
                  You can buy {buyMoreGems} more gem(s) with the remaining discovery coins.
                </p>
              </>
            ) : (
              <>
                <p
                  style={{
                    color: "#FD6845",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  Not enough discovery coins available.
                </p>
                <p style={{ color: "#FD6845", fontSize: "14px" }}>
                  You need {remainingCoinsStatus} more discovery coins to buy {gemCount} gem.
                </p>
              </>
            )}
          </div>
          <div className="quick-purchase-buttons">
            {[5, 10, 20, 25].map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setGemCount(amount);
                  handleGemChange(amount);
                }}
              >
                <Image src={Gem} alt="Gems" width={20} height={20} />+{amount}
              </button>
            ))}
          </div>
        </div>
        <div className="popup-footer">
          <button
            className="understood-btn"
            disabled={!buyStatus}
            onClick={handleBuyGemsFromCoins}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>, document.body)
  );
};

export default BuyGems;