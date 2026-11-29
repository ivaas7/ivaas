import React from "react";
import { TabPanel } from "react-headless-tabs";
import Cards from "../cards/Cards";
const HeadlessTabCards = ({ tabName, tabList, selectedTab }) => {
  return (
    <>
      <TabPanel hidden={selectedTab !== tabName}>
        <Cards data={[]} boxes={3} icon={"fas fa-check-circle"} />
      </TabPanel>
    </>
  );
};

export default HeadlessTabCards;
