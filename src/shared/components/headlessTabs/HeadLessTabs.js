import React from "react";
import { useTabs } from "react-headless-tabs";
import "./HeadlessTabs.css";
import HeadLessTabList from "./HeadLessTabList";
import HeadlessTabCards from "./HeadlessTabCards";
import canadaFlag from "../../img/flags/canada.svg";
import usaFlag from "../../img/flags/usa.svg";
import ukFlag from "../../img/flags/uk.svg";
import australiaFlag from "../../img/flags/australia.svg";
import europeFlag from "../../img/flags/europe.svg";

const HeadLessTabs = () => {
  const [selectedTab, setSelectedTab] = useTabs([
    "canada",
    "usa",
    "uk",
    "australia",
    "schengen",
  ]);
  const tabs = [
    {
      title: "Canada",
      src: canadaFlag,
      tabName: "canada",
    },
    {
      title: "USA",
      src: usaFlag,
      tabName: "usa",
    },
    {
      title: "United Kingdom",
      src: ukFlag,
      tabName: "uk",
    },
    {
      title: "Australia",
      src: australiaFlag,
      tabName: "australia",
    },
    {
      title: "Schengen",
      src: europeFlag,
      tabName: "schengen",
    },
  ];

  const canadaList = [
    "PR Visa - Express Entry",
    "PR Visa - PNP",
    "Student Visa",
    "Open Work Permit",
    "Spouse Visa",
    "Visitor visa",
  ];

  const usaList = [
    "Work Visa – H1B",
    "Study Visa - F1, J1, M1",
    "Dependent Visa",
    "B1/B2 Visa",
    "L1 Visa",
    "Finance Visa",
  ];
  const ukList = [
    "Skilled Worker Visa",
    "Student Visa – Tier 4",
    "Visitor Visa",
    "Spouse Visa",
    "Business Visa",
    "Finance Visa",
  ];
  const australiaList = [
    "PR Visa – Skill Migration",
    "Student Visa",
    "Dependent Visa",
    "Toursit Visa",
    "Visitor Visa",
    "Business Visa",
  ];
  return (
    <>
      <div className="container">
        <nav className="headlesstabs-nav">
          {tabs.map((tab, i) => (
            <li
              key={`headlesstab_${i}`}
              isactive={`${selectedTab === tab.tabName}`}
              className={`${selectedTab === tab.tabName && "active"}`}
              onClick={() => setSelectedTab(tab.tabName)}
            >
              <img src={tab.src} alt={tab.title} width={30} /> {tab.title}
            </li>
          ))}
        </nav>
        <div className="underline"></div>

        <HeadlessTabCards
          tabName={"canada"}
          tabList={canadaList}
          selectedTab={selectedTab}
        />
        <HeadLessTabList
          tabName={"usa"}
          tabList={usaList}
          selectedTab={selectedTab}
        />
        <HeadLessTabList
          tabName={"uk"}
          tabList={ukList}
          selectedTab={selectedTab}
        />
        <HeadLessTabList
          tabName={"australia"}
          tabList={australiaList}
          selectedTab={selectedTab}
        />
        <HeadLessTabList
          tabName={"schengen"}
          tabList={canadaList}
          selectedTab={selectedTab}
        />
      </div>
    </>
  );
};

export default HeadLessTabs;
