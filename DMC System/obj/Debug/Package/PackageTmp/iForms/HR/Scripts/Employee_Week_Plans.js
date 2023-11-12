//shift options
function Emp_Week_plan_Qry(EmployeeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let iQID = EmployeeQID;
    argument.push('');//EmployeeQID
    argument.push(iQID);//PlaneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By SID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Week_Plans.asmx/HR_Att_Emp_Week_plan_Qry";
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                Emp_Week_plan(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function Emp_Week_plan(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tbodyEmp_Week_Plans').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var EmployeeQID = row["EmployeeQID"];
        var PlaneQID = row["PlaneQID"];
        var SID = row["SID"];
        var FromDate = row["FromDate"];
        var EndDate = row["EndDate"];
        var ContactQID_Name = row["ContactQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + PlaneQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + PlaneQID + '-PlaneQIDField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlaneQID + '-SIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlaneQID + '-FromDateField">' + FromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PlaneQID + '-EndDateField">' + EndDate + '</td>';
        rowdetails += '<td class="text-center">';
        //end table row
        //table row Controls
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + EmployeeQID + '" onclick="delete_emp_week_plan(this.name);" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyEmp_Week_Plans').append(rowdetails);
    jQuery('#EMpWeek_PlansLoad').addClass("d-none");
    jQuery('#tbodyEmp_Week_Plans').removeClass("d-none");
    
}

//Select employee
function select_emp() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    jQuery('#LoadEmployee').removeClass("d-none");
    let SelectEmp = jQuery('#SelectEmployee').val();

    if (SelectEmp !== 'Load') {
        jQuery('#LoadEmployee').addClass("d-none");
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//JobQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CurrencyQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//Top

   // let EmployeeQID = jQuery('#SelectEmployee').val();   
    let where = "Working =\'" + 1 + "\'";
    where += " AND [iQID] NOT IN (SELECT [EmployeeQID] FROM [iHrT].[Employee_Week_Plans] WHERE  GETDATE() BETWEEN [FromDate] AND [EndDate] )";
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [ContactQID_Name]');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Qry";
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                emp_selct(response.d);
                jQuery('#LoadEmployee').addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function emp_selct(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }

    let typeoption = '<optgroup id="optgroupempoptions" label="Employee List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["ContactQID_Name"];      
        typeoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectEmployee').append(typeoption);
}

//save employee week plan
function save_emp_week_plan() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    jQuery('#EMpWeek_PlansLoad').removeClass("d-none");
    jQuery('#tbodyEmp_Week_Plans').addClass("d-none");
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let EmployeeQID = jQuery('#SelectEmployee').val();
    argument.push(EmployeeQID);//EmployeeQID

    let PlanQID = $('#inputhiddeniQID').val();
    argument.push(PlanQID);//PlanQID

    argument.push('');//SID

    let FromDate = jQuery('#inputFromDate').val();

   
    if (FromDate === "" || FromDate === null || FromDate === 'undefined') {
        AlertDissmissalText("can not insert FromDate Empty.", "Warning", "#inputFromDate", "before");
        $('#inputFromDate').focus();
        return;
    }
    else
    argument.push(FromDate);//FromDate

    let EndDate = jQuery('#inputEndDate').val();

    if (EndDate === "" || EndDate === null || EndDate === 'undefined') {
        AlertDissmissalText("can not insert EndDate Empty.", "Warning", "#inputEndDate", "before");
        $('#inputEndDate').focus();
        return;
    }
    else
    argument.push(EndDate);//EndDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Week_Plans.asmx/HR_Att_Emp_Week_plan_Ins";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                Emp_Week_plan_Qry(PlanQID);
                clear_emp_week_plan();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );

}
//delete employee week plan
function delete_emp_week_plan(EmployeeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let PlanQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(EmployeeQID);//EmployeeQID
    argument.push(PlanQID);//PlanQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/HR/Att/Employee_Week_Plans.asmx/HR_Att_Employee_Week_Plans_del";


    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                Emp_Week_plan_Qry(PlanQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
//clear
function clear_emp_week_plan() {
    //jQuery('#SelectEmployee')val('');
    jQuery('#inputFromDate').val('');
    jQuery('#inputEndDate').val('');

}