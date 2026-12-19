
import { useEffect, useState } from "react";
import InitialAuth from "./flows/InitialAuth";
import ExistingAccount from "./flows/ExistingAccount";
import NewAccount from "./flows/NewAccount";
import OtpVerification from "./flows/OtpVerification";
import ForgotPassword from "./flows/ForgotPassword";
import CreateProfile from "./flows/CreateProfile";
import WebsitePreview from "../WebsitePreview/WebsitePreview";
import { useNavigate } from "react-router-dom";
export default function AuthModal({ onClose }) {
  const [step, setStep] = useState("initial");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
 

  const goBack = (screen) => setStep(screen);

  if (step === "creator") {
    return <WebsitePreview />;
  }

  const renderScreen = () => {
    switch (step) {
      case "existing":
        return (
          <ExistingAccount
            email={email}
            onBack={() => goBack("initial")}
            onForgotPassword={() => goBack("forgot")}
            onEditEmail={() => goBack("initial")}
            onLogin={() => {
              console.log("Login successful");
              navigate("/preview");
            }}
          />
        );

      case "new":
        return (
          <NewAccount
            email={email}
            onBack={() => goBack("initial")}
            onCreate={() => navigate("/preview")}
          />
        );

      case "otp":
        return (
          <OtpVerification
            phone={phone}
            onBack={() => goBack("initial")}
            onVerify={() => navigate("/preview")}
          />
        );

      case "forgot":
        return <ForgotPassword email={email} onBack={() => goBack("existing")} />;

      case "profile":
        return (
          <CreateProfile
            phone={phone}
            onContinue={(profile) => {
              console.log("Profile created:", profile);
              goBack("creator");
            }}
          />
        );

      default:
        return (
          <InitialAuth
            email={email}
            setEmail={setEmail}
            onContinue={(type) => goBack(type)}
            onPhone={(number) => {
              setPhone(number);
              goBack("otp");
            }}
            onClose={onClose}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm">
      <div className="modal-scroll h-full w-full overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
