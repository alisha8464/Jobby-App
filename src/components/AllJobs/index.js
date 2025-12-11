import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'
import FilterGroup from '../FiltersGroup'
import JobDetailsCard from '../JobDetailsCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class AllJobs extends Component {
  state = {
    profile: {},
    jobsList: [],
    searchInput: '',
    // isLoading: false,
    activeSalaryId: '',
    selectedEmploymentTypes: [],
    jobsApiStatus: apiStatusConstants.initial,
    profileApiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsData()
  }

  getJobsData = async () => {
    const {
      searchInput,
      selectedEmploymentTypes,
      activeSalaryId,
      //   jobsApiStatus,
    } = this.state
    this.setState({jobsApiStatus: apiStatusConstants.inProgress})
    const employmentQuery = selectedEmploymentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentQuery}&minimum_package=${activeSalaryId}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok === true) {
      const fetchedData = data.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobsList: fetchedData,
        jobsApiStatus: apiStatusConstants.success,
        // isLoading: true,
      })
    }
    if (response.status === 400) {
      this.setState({jobsApiStatus: apiStatusConstants.failure})
    }
  }

  renderJobsList = () => {
    const {jobsList} = this.state
    const jobsLength = jobsList.length

    return jobsLength > 0 ? (
      <div className="jobs-list-container">
        <ul className="jobs">
          {jobsList.map(eachJobCard => (
            <JobDetailsCard key={eachJobCard.id} job={eachJobCard} />
          ))}
        </ul>
      </div>
    ) : (
      <div className="no-jobs-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-jobs-img"
        />
        <h1 className="no-jobs-header">No Jobs Found</h1>
        <p className="no-jobs-description">
          We Could not find any jobs. Try other filters.
        </p>
      </div>
    )
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png "
        alt="failure view"
        className="failure-view-img"
      />
      <h1 className="failure-header">Oops! Something Went Wrong </h1>
      <p className="failure-description">
        We Cannot seem to find the page you are looking for.
      </p>
      <button type="button" className="retry-btn">
        Retry
      </button>
    </div>
  )

  getProfileData = async () => {
    this.setState({profileApiStatus: apiStatusConstants.inProgress})
    const apiUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      const fetchedProfile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profile: fetchedProfile,
        profileApiStatus: apiStatusConstants.success,
        // isLoading: true,
      })
    }
    if (response.status === 400) {
      this.setState({profileApiStatus: apiStatusConstants.failure})
    }
  }

  renderProfileData = () => {
    const {profile} = this.state
    return (
      <div className="profile-container">
        <img
          src={profile.profileImageUrl}
          alt={profile.name}
          className="profile-img"
        />
        <h3 className="profile-name">{profile.name}</h3>
        <p className="profile-bio">{profile.shortBio}</p>
      </div>
    )
  }

  renderProfileLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderProfileDataFailureView = () => (
    <div className="profile-failure-container">
      <button type="button" onClick={this.getProfileData}>
        Retry
      </button>
    </div>
  )

  changeSearchInput = searchInput => {
    this.setState({searchInput})
  }

  enterSearchInput = () => {
    this.getJobsData()
  }

  changeEmployee = updatedTypes => {
    this.setState({selectedEmploymentTypes: updatedTypes}, this.getJobsData)
  }

  changeSalary = activeSalaryId => {
    this.setState({activeSalaryId}, this.getJobsData)
  }

  renderApiStatus = () => {
    const {jobsApiStatus} = this.state
    switch (jobsApiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      case apiStatusConstants.success:
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  renderProfileOverallData = () => {
    const {profileApiStatus} = this.state
    switch (profileApiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderProfileLoading()
      case apiStatusConstants.success:
        return this.renderProfileData()
      case apiStatusConstants.failure:
        return this.renderProfileDataFailureView()
      default:
        return null
    }
  }

  render() {
    const {
      searchInput,
      activeEmployeeId,
      activeSalaryId,
      selectedEmploymentTypes,
    } = this.state
    return (
      <div className="all-jobs-container">
        <FilterGroup
          searchInput={searchInput}
          changeSearchInput={this.changeSearchInput}
          renderProfileOverallData={this.renderProfileOverallData}
          enterSearchInput={this.enterSearchInput}
          activeEmployeeId={activeEmployeeId}
          changeEmployee={this.changeEmployee}
          activeSalaryId={activeSalaryId}
          changeSalary={this.changeSalary}
          selectedEmploymentTypes={selectedEmploymentTypes}
        />
        {this.renderApiStatus()}
      </div>
    )
  }
}
export default AllJobs
