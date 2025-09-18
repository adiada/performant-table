import React, { ChangeEventHandler, useEffect, useRef, useState } from "react";
import isEqual from "lodash/isEqual";
import logo from "./logo.svg";
import "./App.css";
import {
  Health,
  NarutoRecord,
  SearchByOptions,
  SortState,
} from "./types/types";
import { SpinnerCircular } from "spinners-react";
import Popover from "./HealthPopover";
import HealthPopover from "./HealthPopover";

const INITIAL_SELECTED_HEALTH: Record<Health, boolean> = {
  Healthy: true,
  Injured: true,
  Critical: true,
};
const INITIAL_POWER_SORT: SortState = "NONE";
const INITIAL_SEARCH = "";
const INITIAL_SEARCH_BY: SearchByOptions = "Name";

function App() {
  const [count, setCount] = useState(0);
  const [records, setRecords] = useState<NarutoRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<NarutoRecord[]>([]);
  const [selectedRecords, setSelectedRecords] = useState<NarutoRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>(INITIAL_SEARCH);
  const [powerSort, setPowerSort] = useState<SortState>(INITIAL_POWER_SORT);
  const [searchBy, setSearchBy] = useState<SearchByOptions>(INITIAL_SEARCH_BY);

  const [selectedHealth, setSelectedHealth] = useState<Record<Health, boolean>>(
    INITIAL_SELECTED_HEALTH
  );

  const onSetSearchBy = (val: SearchByOptions) => {
    setSearchBy(val);
  };

  const onResetAllFilters = () => {
    setSearch(INITIAL_SEARCH);
    setPowerSort(INITIAL_POWER_SORT);
    setSelectedHealth(INITIAL_SELECTED_HEALTH);
    setSearchBy(INITIAL_SEARCH_BY);
    setSelectedRecords([]);
  };

  const showResetFilters = () => {
    return (
      search !== INITIAL_SEARCH ||
      !isEqual(selectedHealth, INITIAL_SELECTED_HEALTH) ||
      powerSort !== INITIAL_POWER_SORT ||
      searchBy !== INITIAL_SEARCH_BY ||
      selectedRecords?.length > 0
    );
  };

  const handleCheckboxChange = (status: Health) => {
    setSelectedHealth((prev) => ({
      ...prev,
      [status]: !prev[status] as boolean,
    }));
  };

  const handlePowerSortChange = () => {
    if (powerSort === "NONE") {
      setPowerSort("ASC");
    } else if (powerSort === "ASC") {
      setPowerSort("DESC");
    } else {
      setPowerSort("NONE");
    }
  };

  const getTableReport = async () => {
    setLoading(true);
    const resp = await fetch("https://project-data-eljz.onrender.com/naruto-characters");
    const data = await resp.json();
    setRecords(data);
    setFilteredRecords(data);
    setLoading(false);
  };

  const onSubmit = () => {
    console.log(
      "Selected Entity Ids",
      selectedRecords.map((elem) => elem.id) || []
    );
  };

  const onRecordSelect = (
    _: React.ChangeEvent<HTMLInputElement>,
    record: NarutoRecord
  ) => {
    const recordIndex = selectedRecords.findIndex(
      (elem) => elem.id === record.id
    );
    if (recordIndex === -1) {
      setSelectedRecords((prevRecords) => [...prevRecords, record]);
    } else {
      selectedRecords.splice(recordIndex, 1);
      setSelectedRecords([...selectedRecords]);
    }
  };

  const isRecordSelected = (record: NarutoRecord) => {
    const recordIndex = selectedRecords.findIndex(
      (elem) => elem.id === record.id
    );
    return recordIndex !== -1;
  };

  useEffect(() => {
    getTableReport();
  }, []);

  useEffect(() => {
    let filteredRecords = [...records];
    if (search) {
      filteredRecords = records.filter((elem) => {
        if (searchBy === "Name") {
          return elem.name.toLowerCase().includes(search.toLowerCase());
        } else if (searchBy === "Location") {
          return elem.location.toLowerCase().includes(search.toLowerCase());
        }
      });
    }

    const selectedHealthFilters = Object.keys(selectedHealth).filter(
      (elem: any) => selectedHealth[elem as Health]
    );
    if (selectedHealthFilters.length < Object.keys(selectedHealth).length) {
      filteredRecords = filteredRecords.filter((elem) =>
        selectedHealthFilters.includes(elem.health)
      );
    }

    if (powerSort === "ASC") {
      filteredRecords = filteredRecords.sort(
        (elem1, elem2) => elem1.power - elem2.power
      );
    }
    if (powerSort === "DESC") {
      filteredRecords = filteredRecords.sort(
        (elem1, elem2) => elem2.power - elem1.power
      );
    }

    setFilteredRecords([...filteredRecords]);
  }, [search, selectedHealth, powerSort, searchBy]);

  const popOverButtonElem = () => {
    return (
      <>
        <HealthPopover
          selectedHealth={selectedHealth}
          onChange={handleCheckboxChange}
        />
      </>
    );
  };

  const sortButtonElem = () => {
    return <button onClick={handlePowerSortChange}>▼</button>;
  };

  return (
    <div className="App">
      <div className="tableContainer">
        <div className="searchBar">
          <div className="searchSection">
            <input
              className="searchInput"
              type="text"
              placeholder="search by"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              data-testid="searchInputId"
            />
            <form
              className="searchRadioBtns"
              onChange={(e: any) => {
                onSetSearchBy(e.target.value);
              }}
            >
              <label>
                <input
                  type="radio"
                  name="SearchType"
                  checked={searchBy === "Name"}
                  value="Name"
                />
                Name
              </label>

              <label>
                <input
                  type="radio"
                  name="SearchType"
                  checked={searchBy === "Location"}
                  value="Location"
                />
                Location
              </label>
            </form>
          </div>
          <div>
            {showResetFilters() ? (
              <button onClick={onResetAllFilters} className="submitBtn resetBtn">
                ↻ Reset All
              </button>
            ) : null}
            <button className="submitBtn" onClick={onSubmit}>
              submit
            </button>
          </div>
        </div>
        <div className="innerTableContainer">
          {loading ? (
            <SpinnerCircular className="spinnerClass" />
          ) : (
            <table className="innerMainTable" border={1}>
              <thead>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Health {popOverButtonElem()}</th>
                  <th>Power {sortButtonElem()}</th>
                </tr>
              </thead>
              <tbody className="tableBody">
                {filteredRecords?.length ? (
                  filteredRecords.map((record) => (
                    <tr>
                      <td>
                        {" "}
                        <input
                          type="checkbox"
                          checked={isRecordSelected(record)}
                          className="recordCheck"
                          onChange={(e) => onRecordSelect(e, record)}
                        />
                      </td>
                      <td data-testid={record.id}>{record.name}</td>
                      <td>{record.location}</td>
                      <td>{record.health}</td>
                      <td>{record.power}</td>
                    </tr>
                  ))
                ) : (
                  <div className="noRecordsClass">{"No Records found"}</div>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
