import CreateTicket from "./CreateTicket";
import "./SupportPage.css";
import Hero from "./Hero";
export default function SupportPage() {
  return (
    <>
      <Hero />
      <CreateTicket
        ticketHeading_1="Account Opening "
        ticketHeading_2="Your Zerodha Account "
        ticketHeading_3="Kite "
        Link_1="Resident individual"
        Link_2="Minor"
        Link_3=" Non Resident Indian (NRI)"
        Link_4="Company, Partnership, HUF and LLP"
        Link_5="Glossary"
        Link_6=""
        Link_7=""
        Link_8=" Your Profile"
        Link_9="Account modification"
        Link_10="Client Master Report (CMR) and Depository Participant (DP)"
        Link_11="Nomination"
        Link_12="Transfer and conversion of securities"
        Link_13=""
        Link_14=""
        Link_15="IPO"
        Link_16="Trading FAQs"
        Link_17="Margin Trading Facility (MTF) and Margins"
        Link_18="Charts and orders"
        Link_19="Alerts and Nudges"
        Link_20="General"
        Link_21=""
      />
       <CreateTicket
        ticketHeading_1="Funds "
        ticketHeading_2="Console "
        ticketHeading_3="Coin"
        Link_1="Add money"
        Link_2="Withdraw money"
        Link_3=" Add bank accounts"
        Link_4="eMandates"
        Link_5=""
        Link_6=""
        Link_7=""
        Link_8=" Portfolio"
        Link_9="Corporate actions"
        Link_10="Funds statement"
        Link_11="Reports"
        Link_12="Profile"
        Link_13="Segments"
        Link_14=""
        Link_15="Understanding mutual funds and Coin"
        Link_16="Coin app"
        Link_17="Coin web"
        Link_18="Transactions and reports"
        Link_19="National Pension Scheme (NPS)"
        Link_20=""
        Link_21=""
      />
    </>
  );
}
