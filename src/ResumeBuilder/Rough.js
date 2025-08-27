import { Component } from "react";
import "../App.css";   // file in outer folder
import ResumeBuilder from './ResumeBuilder';
//import ResumeComponentRebuild from './ResumeComponentRebuild';


class AppJS extends Component {
    render() {
        return (
            <div className="container">
                <div className="card animated fadeInLeft">
                    <div className="card-body">

                        <h3 className="card-title">Education Info</h3>
                        <hr />
                    </div>
                    <form onSubmit={this.continue}>





                        <div className="row col-lg-10 mx-auto">
                            <div className="col-lg-12 text-left">
                                <h3><b><i className="fas fa-check-circle mr-1"></i>1</b></h3>
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>College/University*</label>
                                <input type="text" name="edu1_school" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_school} onChange={handleChange} required />
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>Year*</label>
                                <input type="text" name="edu1_year" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_year} onChange={handleChange} required />
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>Qualification*</label>
                                <input type="text" name="edu1_qualification" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_qualification} onChange={handleChange} required />
                            </div>

                        </div>
                        <div className="row col-lg-10 mx-auto">
                            <div className="col-lg-12 text-left">
                                <label>Description*</label>
                                <input type="text" name="edu1_desc" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_desc} onChange={handleChange} required />
                            </div>
                        </div>


                        <br />




                        <div className="row col-lg-10 mx-auto">
                            <div className="col-lg-12 text-left">
                                <h3><b><i className="fas fa-check-circle mr-1"></i>2</b></h3>
                                <hr />
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>School</label>
                                <input type="text" name="edu2_school" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_school} onChange={handleChange} />
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>Year</label>
                                <input type="text" name="edu2_year" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_year} onChange={handleChange} />
                            </div>
                            <div className="col-lg-4 text-left">
                                <label>Qualification</label>
                                <input type="text" name="edu2_qualification" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_qualification} onChange={handleChange} />
                            </div>

                        </div>
                        <div className="row col-lg-10 mx-auto">
                            <div className="col-lg-12 text-left">
                                <label>Description</label>
                                <input type="text" name="edu2_desc" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_desc} onChange={handleChange} />
                            </div>
                        </div>




                        <br />
                        <div className="container text-center">
                            <button type="button" className="btn btn-info" onClick={this.back}><i className="fas fa-angle-left mr-1"></i>Back</button>
                            <button type="submit" className="btn btn-info">Next<i className="fas fa-angle-right ml-1"></i></button>
                        </div>
                        <br />

                    </form>

                </div>



















                <div className="card animated fadeInLeft">
                    <div className="card-body">

                        <h3 className="card-title">Miscellaneous</h3>
                        <hr />
                    </div>
                    {/* <form onSubmit={this.formSubmit}> */}
                    <form onSubmit={this.continue}>
                        <div className="row col-lg-10 mx-auto">

                            <div className="col-lg-6 md-form">
                                <input type="text" name="extra_1" className="form-control" defaultValue={values.status === 1 ? '' : values.extra_1} onChange={handleChange} required />
                                <label htmlFor="extra_1">Languages</label>
                            </div>
                            <div className="col-lg-6 md-form">
                                <input type="text" name="extra_2" className="form-control" defaultValue={values.status === 1 ? '' : values.extra_2} onChange={handleChange} required />
                                <label htmlFor="extra_2">Hobbies</label>
                            </div>
                        </div>
                        <br />
                        <div className="row col-lg-10 mx-auto">

                            <div className="col-lg-6 md-form">
                                <input type="text" name="extra_3" id="extra_3" className="form-control" defaultValue={values.status === 1 ? '' : values.extra_3} onChange={handleChange} required />
                                <label htmlFor="extra_3">Activity/Achievement</label>
                            </div>
                            <div className="col-lg-6 md-form">
                                <input type="text" name="extra_4" id="extra_4" className="form-control" defaultValue={values.status === 1 ? '' : values.extra_4} onChange={handleChange} required />
                                <label htmlFor="extra_4">Activity/Achievement</label>
                            </div>
                        </div>

                        <div className="row col-lg-10 mx-auto">
                            <div className="col-lg-12 md-form">
                                <input type="text" name="extra_5" id="extra_5" className="form-control" defaultValue={values.status === 1 ? '' : values.extra_5} onChange={handleChange} required />
                                <label htmlFor="extra_5">Activity/Achievement</label>
                            </div>
                        </div>
                        <br />
                        <div className="container text-center">
                            <button type="button" className="btn btn-info" onClick={this.back}><i className="fas fa-angle-left mr-1"></i>Back</button>
                            <button type="submit" className="btn btn-info" >Download PDF<i className="fas fa-download ml-1"></i></button>
                        </div>
                        <br />
                    </form>
                </div>

            </div>
        );
    }
}
export default AppJS;















<div className="container">
    <div className="card animated fadeInLeft">
        <div className="card-body">

            <h3 className="card-title">Education Info</h3>
            <hr />
        </div>
        <form onSubmit={this.continue}>





            <div className="row col-lg-10 mx-auto">
                <div className="col-lg-12 text-left">
                    <h3><b><i className="fas fa-check-circle mr-1"></i>1</b></h3>
                </div>
                <div className="col-lg-4 text-left">
                    <label>College/University*</label>
                    <input type="text" name="edu1_school" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_school} onChange={handleChange} required />
                </div>
                <div className="col-lg-4 text-left">
                    <label>Year*</label>
                    <input type="text" name="edu1_year" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_year} onChange={handleChange} required />
                </div>
                <div className="col-lg-4 text-left">
                    <label>Qualification*</label>
                    <input type="text" name="edu1_qualification" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_qualification} onChange={handleChange} required />
                </div>

            </div>
            <div className="row col-lg-10 mx-auto">
                <div className="col-lg-12 text-left">
                    <label>Description*</label>
                    <input type="text" name="edu1_desc" className="form-control" defaultValue={values.status === 1 ? '' : values.edu1_desc} onChange={handleChange} required />
                </div>
            </div>


            <br />




            <div className="row col-lg-10 mx-auto">
                <div className="col-lg-12 text-left">
                    <h3><b><i className="fas fa-check-circle mr-1"></i>2</b></h3>
                    <hr />
                </div>
                <div className="col-lg-4 text-left">
                    <label>School</label>
                    <input type="text" name="edu2_school" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_school} onChange={handleChange} />
                </div>
                <div className="col-lg-4 text-left">
                    <label>Year</label>
                    <input type="text" name="edu2_year" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_year} onChange={handleChange} />
                </div>
                <div className="col-lg-4 text-left">
                    <label>Qualification</label>
                    <input type="text" name="edu2_qualification" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_qualification} onChange={handleChange} />
                </div>

            </div>
            <div className="row col-lg-10 mx-auto">
                <div className="col-lg-12 text-left">
                    <label>Description</label>
                    <input type="text" name="edu2_desc" className="form-control" defaultValue={values.status === 1 ? '' : values.edu2_desc} onChange={handleChange} />
                </div>
            </div>

            {/* col-lg-6 md-form */}


            <br />
            <div className="container text-center">
                <button type="button" className="btn btn-info" onClick={this.back}><i className="fas fa-angle-left mr-1"></i>Back</button>
                <button type="submit" className="btn btn-info">Next<i className="fas fa-angle-right ml-1"></i></button>
            </div>
            <br />

        </form>

    </div>






