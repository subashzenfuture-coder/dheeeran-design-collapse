import { Link } from "react-router-dom";
import "./ChitPlans.css";

import { useState } from "react";

export const ChitPlans = () => {
  const [activeTab, setActiveTab] = useState("weekly");
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState("");

  const [formData, setFormData] = useState({
    planDuration: "",
    planDesc: "",
    max_investment: "",
    installment_amount: "",
    no_of_installments: "",
    installment_type: "",
    singlePayment: "",
    highGross: "",
    lowGross: "",
    highProfit: "",
    lowProfit: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleErrors = () => {
    let newErrors = {};

    if (!formData.planDuration) {
      newErrors.planDurationError = "Please Enter the Input Field";
    }

    if (!formData.planDesc) {
      newErrors.planDescError = "Please Enter the Input Field";
    }
    if (!formData.max_investment) {
      newErrors.max_investment = "Please Enter the Input Field";
    }

    if (!formData.installment_amount) {
      newErrors.installment_amount = "Please Enter the Input Field";
    }

    if (!formData.no_of_installments) {
      newErrors.no_of_installments = "Please Enter the Input Field";
    }

    if (!formData.installment_type) {
      newErrors.installment_type = "Please Enter the Input Field";
    }

    if (!formData.singlePayment) {
      newErrors.singlePaymentError = "Please Enter the Input Field";
    } else if (isNaN(formData.singlePayment)) {
      newErrors.singlePaymentError = "Please Enter Valid Input";
    }

    if (!formData.lowGross) {
      newErrors.lowGrossError = "Please Enter the Input Field";
    } else if (isNaN(formData.lowGross)) {
      newErrors.lowGrossError = "Please Enter Valid Input";
    }

    if (!formData.highGross) {
      newErrors.highGrossError = "Please Enter the Input Field";
    } else if (isNaN(formData.highGross)) {
      newErrors.highGrossError = "Please Enter Valid Input";
    }

    if (!formData.lowProfit) {
      newErrors.lowProfitError = "Please Enter the Input Field";
    } else if (isNaN(formData.lowProfit)) {
      newErrors.lowProfitError = "Please Enter Valid Input";
    }

    if (!formData.highProfit) {
      newErrors.highProfitError = "Please Enter the Input Field";
    } else if (isNaN(formData.highProfit)) {
      newErrors.highProfitError = "Please Enter Valid Input";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!handleErrors()) return;
  };

  const tabs = [
    { id: "weekly", label: "Weekly", desc: "7 Days Cycle", icon: "bi bi-calendar-day" },
    { id: "monthly", label: "Monthly", desc: "30 Days Cycle", icon: "bi bi-calendar2-month" },
    { id: "90 days", label: "90 Days", desc: "Quarterly", icon: "bi bi-clock-history" },
    { id: "100 days", label: "100 Days", desc: "Long Term", icon: "bi bi-hourglass" },
  ];

  return (
    <>
      <div className="plan_detail">
        <div className="d-flex align-items-center gap-2">
          {/* Tabs */}
          <div className="plan_tabs flex-fill">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={` ${activeTab === tab.id ? "tab_items active" : "tab_items"}`}>
                &nbsp;{tab.label} <small>({tab.desc})</small>
              </button>
            ))}
          </div>

          <div className="text-end my-3 flex-fill">
            <button className="btn main-btn" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
              <i className="bi bi-plus-circle"></i>&nbsp;Add New Plans
            </button>
          </div>
        </div>

        {/* Table */}
        {activeTab === "weekly" && (
          <div className="common-table-wrapper mt-3">
            <table className="common-table table-striped">
              <thead className="">
                <tr>
                  <th>S.No</th>
                  <th>Days</th>
                  <th>No Of Installments</th>
                  <th>Installment Amount</th>
                  <th>Single Payment</th>
                  <th>Low Gross Amount</th>
                  <th>Highest Gross Amount</th>
                  <th>Profit Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Weekly</td>
                  <td>16</td>
                  <td>₹1250</td>
                  <td>₹20000</td>
                  <td>₹20100</td>
                  <td>₹22500</td>
                  <td>100 to 2500 </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Weekly</td>
                  <td>16</td>
                  <td>₹2500</td>
                  <td>₹40000</td>
                  <td>₹45000</td>
                  <td>₹50000</td>
                  <td>200 to 5000 </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Weekly</td>
                  <td>16</td>
                  <td>₹5000</td>
                  <td>₹80000</td>
                  <td>₹90000</td>
                  <td>₹100000</td>
                  <td>250 to 10000 </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "monthly" && (
          <div className="common-table-wrapper mt-3">
            <table className="common-table table-striped">
              <thead className="">
                <tr>
                  <th>S.No</th>
                  <th>Days</th>
                  <th>No Of Installments</th>
                  <th>Installment Amount</th>
                  <th>Single Payment</th>
                  <th>Low Gross Amount</th>
                  <th>Highest Gross Amount</th>
                  <th>Profit Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Monthly</td>
                  <td>10</td>
                  <td>₹5000</td>
                  <td>₹50000</td>
                  <td>₹50500</td>
                  <td>₹60250</td>
                  <td>500 to 10250</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Monthly</td>
                  <td>10</td>
                  <td>₹10000</td>
                  <td>₹100000</td>
                  <td>₹100750</td>
                  <td>₹102500</td>
                  <td>750 to 2500</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Monthly</td>
                  <td>10</td>
                  <td>₹20000</td>
                  <td>₹200000</td>
                  <td>₹201000</td>
                  <td>₹205000</td>
                  <td>1000 to 5000</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Monthly</td>
                  <td>10</td>
                  <td>₹4000</td>
                  <td>₹40000</td>
                  <td>₹40150</td>
                  <td>₹50000</td>
                  <td>150 to 10000</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "90 days" && (
          <div className="common-table-wrapper mt-3">
            <table className="common-table table-striped">
              <thead className="">
                <tr>
                  <th>S.No</th>
                  <th>Days</th>
                  <th>No Of Installments</th>
                  <th>Installment Amount</th>
                  <th>Single Payment</th>
                  <th>Low Gross Amount</th>
                  <th>Highest Gross Amount</th>
                  <th>Profit Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>90</td>
                  <td>95</td>
                  <td>-</td>
                  <td>₹5000</td>
                  <td>₹5050</td>
                  <td>₹6250</td>
                  <td>50 to 1250</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>90</td>
                  <td>95</td>
                  <td>-</td>
                  <td>₹10000</td>
                  <td>₹10075</td>
                  <td>₹12500</td>
                  <td>75 to 2500</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>90</td>
                  <td>95</td>
                  <td>-</td>
                  <td>₹20000</td>
                  <td>₹25100</td>
                  <td>₹25000</td>
                  <td>100 to 5000</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>90</td>
                  <td>95</td>
                  <td>-</td>
                  <td>₹40000</td>
                  <td>₹40150</td>
                  <td>₹50000</td>
                  <td>150 to 10000</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>90</td>
                  <td>95</td>
                  <td>-</td>
                  <td>₹80000</td>
                  <td>₹80200</td>
                  <td>₹100000</td>
                  <td>200 to 20000</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "100 days" && (
          <div className="common-table-wrapper mt-3">
            <table className="common-table table-striped">
              <thead className="">
                <tr>
                  <th>S.No</th>
                  <th>Days</th>
                  <th>No Of Installments</th>
                  <th>Installment Amount</th>
                  <th>Single Payment</th>
                  <th>Low Gross Amount</th>
                  <th>Highest Gross Amount</th>
                  <th>Profit Range</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>100</td>
                  <td>105</td>
                  <td>-</td>
                  <td>₹5000</td>
                  <td>₹5050</td>
                  <td>₹6250</td>
                  <td>50 to 1250</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>100</td>
                  <td>105</td>
                  <td>-</td>
                  <td>₹10000</td>
                  <td>₹10075</td>
                  <td>₹12500</td>
                  <td>75 to 2500</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>100</td>
                  <td>105</td>
                  <td>-</td>
                  <td>₹20000</td>
                  <td>₹25100</td>
                  <td>₹25000</td>
                  <td>100 to 5000</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>100</td>
                  <td>105</td>
                  <td>-</td>
                  <td>₹40000</td>
                  <td>₹40150</td>
                  <td>₹50000</td>
                  <td>150 to 10000</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>100</td>
                  <td>105</td>
                  <td>-</td>
                  <td>₹80000</td>
                  <td>₹80200</td>
                  <td>₹100000</td>
                  <td>200 to 20000</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div
          className="modal form-modal fade"
          id="staticBackdrop"
          data-bs-backdrop="static"
          data-bs-keyboard="false"
          tabindex="-1"
          aria-labelledby="staticBackdropLabel"
          aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="staticBackdropLabel">
                  Add New Plan
                </h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form className="group-form-detail " onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <h6 className="mb-3">Plan Label</h6>
                    <div className="row gy-4">
                      <div className="col-lg-4">
                        <label htmlFor="" className="form-label">
                          Plan Duration
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.planDuration}
                          name="planDuration"
                          placeholder="Ex : 90 Days , 100 Days"
                          onChange={handleChange}
                        />
                        {errors.planDurationError && <small className="text-danger">{errors.planDurationError}</small>}
                      </div>
                      <div className="col-lg-4">
                        <label htmlFor="" className="form-label">
                          Plan Desc
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.planDesc}
                          name="planDesc"
                          placeholder="Ex : Long Term , Quarterly"
                          onChange={handleChange}
                        />
                        {errors.planDescError && <small className="text-danger">{errors.planDescError}</small>}
                      </div>
                    </div>
                  </div>
                  <h6 className="mb-3">Plan Detail</h6>
                  <div className="row gy-4 align-items-center">
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        Max Investment Amount
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.max_investment}
                        onChange={handleChange}
                        name="total_value"
                        placeholder="Ex : 100000, 200000"
                      />
                       {errors.max_investment && <small className="text-danger">{errors.max_investment}</small>}
                    </div>
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        Installment Amount
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.installment_amount}
                        onChange={handleChange}
                        name="total_value"
                        placeholder="Ex : 2000, 1500"
                      />
                       {errors.installment_amount && <small className="text-danger">{errors.installment_amount}</small>}
                    </div>
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        No Of Installments
                      </label>
                      <div className="row">
                        <div className="col-6">
                          <input
                            type="text"
                            value={formData.no_of_installments}
                            name="lowProfit"
                            className="form-control"
                            placeholder="Count"
                            onChange={handleChange}
                          />
                          {errors.no_of_installments && <small className="text-danger">{errors.no_of_installments}</small>}
                        </div>
                        <div className="col-6">
                          <select name="" id="" className="form-control" value={formData.installment_type}>
                            <option value="days">Days</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                          </select>
                          {errors.installment_type && <small className="text-danger">{errors.installment_type}</small>}
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        Single Payment / Amount
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.singlePayment}
                        name="singlePayment"
                        placeholder="Ex : 10000 , 20000"
                        onChange={handleChange}
                      />
                      {errors.singlePaymentError && <small className="text-danger">{errors.singlePaymentError}</small>}
                    </div>
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        Low Gross Amount
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.lowGross}
                        name="lowGross"
                        placeholder="Ex :50000, 80000"
                        onChange={handleChange}
                      />
                      {errors.lowGrossError && <small className="text-danger">{errors.lowGrossError}</small>}
                    </div>
                    <div className="col-lg-4">
                      <label htmlFor="" className="form-label">
                        Highest Gross Amount
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.highGross}
                        name="highGross"
                        placeholder="Ex :50000, 80000"
                        onChange={handleChange}
                      />
                      {errors.highGrossError && <small className="text-danger">{errors.highGrossError}</small>}
                    </div>
                    <div className="col-lg-8">
                      <label htmlFor="" className="form-label">
                        Profit Range
                      </label>
                      <div className="row">
                        <div className="col-6">
                          <input
                            type="text"
                            value={formData.lowProfit}
                            name="lowProfit"
                            className="form-control"
                            placeholder="From"
                            onChange={handleChange}
                          />
                          {errors.lowProfitError && <small className="text-danger">{errors.lowProfitError}</small>}
                        </div>
                        <div className="col-6">
                          <input
                            type="text"
                            value={formData.highProfit}
                            name="highProfit"
                            className="form-control"
                            placeholder="To"
                            onChange={handleChange}
                          />
                          {errors.highProfitError && <small className="text-danger">{errors.highProfitError}</small>}
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 align-self-end">
                      <button type="submit" className="btn main-btn  w-100">
                        + &nbsp; Add Row
                      </button>
                    </div>
                  </div>
                </form>
                <div className="mt-4 text-end">
                  <button type="button" className="btn filter-btn" data-bs-dismiss="modal">
                    Discard
                  </button>
                  <button type="button" className="btn main-btn ms-2">
                    Save Plan
                  </button>
                </div>
                <div className="mt-3">
                  <div className="common-table-wrapper mt-5">
                    <table className="common-table table-striped">
                      <thead className="">
                        <tr>
                          <th>S.No</th>
                          <th>Days</th>
                          <th>No Of Installments</th>
                          <th>Installment Amount</th>
                          <th>Single Payment</th>
                          <th>Low Gross Amount</th>
                          <th>Highest Gross Amount</th>
                          <th>Profit Range</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>1</td>
                          <td>Weekly</td>
                          <td>16</td>
                          <td>3000</td>
                          <td>10500</td>
                          <td>22500</td>
                          <td>25000</td>
                          <td>100 to 2500 </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
