import {AiOutlineSearch} from 'react-icons/ai'

import './index.css'

const employmentTypeList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FilterGroup = props => {
  const {
    renderProfileOverallData,
    selectedEmploymentTypes,
    changeEmployee,
    activeSalaryId,
    changeSalary,
    searchInput,
    changeSearchInput,
    enterSearchInput,
  } = props

  const onClickCheckbox = id => {
    let updatedCheckbox = []

    if (selectedEmploymentTypes.includes(id)) {
      updatedCheckbox = selectedEmploymentTypes.filter(item => item !== id)
    } else {
      updatedCheckbox = [...selectedEmploymentTypes, id]
    }

    changeEmployee(updatedCheckbox)
  }

  const onClickSalary = id => {
    changeSalary(id)
  }

  const onEnterKey = event => {
    if (event.key === 'Enter') {
      enterSearchInput()
    }
  }

  return (
    <div className="filters-container">
      {/* Search */}
      <div className="search-box">
        <input
          type="search"
          placeholder="Search"
          data-testid="searchButton"
          value={searchInput}
          className="search-input"
          onChange={e => changeSearchInput(e.target.value)}
          onKeyDown={onEnterKey}
        />
        <AiOutlineSearch className="search-icon" onClick={enterSearchInput} />
      </div>

      {renderProfileOverallData()}
      <hr className="line" />

      {/* Employment */}
      <h1 className="employee">Type of Employment</h1>
      <ul className="employee-list">
        {employmentTypeList.map(eachEmployee => (
          <li className="label-data" key={eachEmployee.employmentTypeId}>
            <input
              id={eachEmployee.employmentTypeId}
              type="checkbox"
              className="checkbox"
              checked={selectedEmploymentTypes.includes(
                eachEmployee.employmentTypeId,
              )}
              onChange={() => onClickCheckbox(eachEmployee.employmentTypeId)}
            />
            <label
              htmlFor={eachEmployee.employmentTypeId}
              className="checkbox-label"
            >
              {eachEmployee.label}
            </label>
          </li>
        ))}
      </ul>

      <hr className="line" />

      {/* Salary */}
      <h1 className="salary-h1">Salary Range</h1>
      <ul className="salary-list">
        {salaryRangesList.map(eachSalary => (
          <li className="label-data" key={eachSalary.salaryRangeId}>
            <input
              type="radio"
              id={eachSalary.salaryRangeId}
              className="radio"
              checked={activeSalaryId === eachSalary.salaryRangeId}
              onChange={() => onClickSalary(eachSalary.salaryRangeId)}
            />
            <label className="radio-label" htmlFor={eachSalary.salaryRangeId}>
              {eachSalary.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default FilterGroup
