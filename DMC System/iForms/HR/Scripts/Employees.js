jQuery(window).ready(
    function () {
        InitEmployees();    

        $('#SelectContact').select2({
            dropdownParent: $('#exampleModal')
        });
    }    
);

//Save
function Employees_Save() {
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

    let iQID = $('#inputhiddenEmployee').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';

    }
    else {
        argument.push(iQID);//iQID   0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2

    let ContactQID = jQuery('#SelectContact').val();
    if (ContactQID === "Load")
        ContactQID = '';
    argument.push(ContactQID);//ContactQID   3
    getContactName(ContactQID);
    
    let JobQID = jQuery('#SelectJob').val();
    //if (JobQID === "Load")
    //    JobQID = '';
    argument.push(JobQID);//JobQID     4
    getJobName(JobQID);
    
    let LocationQID = jQuery('#SelectLocation').val();
    //if (LocationQID === "Load")
    //    LocationQID = '';
    argument.push(LocationQID);//LocationQID     5
    //getLocationName(LocationQID);
    
    let DepartmentQID = jQuery('#SelectDepartment').val();
    //if (DepartmentQID === "Load")
    //    DepartmentQID = '';
    argument.push(DepartmentQID);//DepartmentQID    6

    let CurrencyQID = jQuery('#SelectCurrency').val();
    //if (CurrencyQID === "Load")
    //    CurrencyQID = '';
    argument.push(CurrencyQID);//CurrencyQID      7

    let ClassQID = jQuery('#SelectClass').val();
    //if (ClassQID === "Load")
    //    ClassQID = '';
    argument.push(ClassQID);//ClassQID    8

    let CategoryQID = jQuery('#SelectCategory').val();
    //if (CategoryQID === "Load")
    //    CategoryQID = '';
    argument.push(CategoryQID);//CategoryQID     9

    let DivisionQID = jQuery('#SelectDivision').val();
    //if (DivisionQID === "Load")
    //    DivisionQID = '';
    argument.push(DivisionQID);//DivisionQID     10

    let SectorQID = jQuery('#SelectSector').val();
    //if (SectorQID === "Load")
    //    SectorQID = '';
    argument.push(SectorQID);//SectorQID     11

    let SectionQID = jQuery('#SelectSection').val();
    //if (SectionQID === "Load")
    //    SectionQID = '';
    argument.push(SectionQID);//SectionQID     12

    let GroupQID = jQuery('#SelectGroup').val();
    //if (GroupQID === "Load")
    //    GroupQID = '';
    argument.push(GroupQID);//GroupQID    13
       
    let Join = jQuery('#inputJoin').val();
    argument.push(Join);//Join   14

    let Hiring = jQuery('#inputHiring').val();
    argument.push(Hiring);//Hiring   15

    let Working = '';
    if ($("#checkboxWorking").is(':checked'))
        Working = true;
    else
        Working = false;
    argument.push(Working);//Working    16


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Upd";
    }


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
                if (iQID === '') ShowNewEmployees(response.d);
                else UpdateEmployeeRow(argument);
                clearForm();     
                if (event === 'Insert') AlertDissmissalText('Employee Saved Successfully!', "Success", "#divEmployees", "before");
                else AlertDissmissalText('Employee Updated Successfully!', "Success", "#divEmployees", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
}

function getContactName(ContactQID) {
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
    argument.push(ContactQID);//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//departmentQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//currencyQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order
      

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_SelectCommands_Sp_Qry";
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_PersonsQry";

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
                initContactName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}
function initContactName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var ContactQID_Name = row["Name"];
    $('#inputhiddenContactName').val(ContactQID_Name);

}

function getJobName(JobQID) {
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
    argument.push(JobQID);//iQID
    argument.push('');//JobQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Jobs.asmx/iHrE_Jobs_Sp_Qry";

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
                initJobName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}
function initJobName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var JobQID_Name = row["Name"];
    $('#inputhiddenJobName').val(JobQID_Name);

}

function ShowNewEmployees(result) {
     
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID = row["ContactQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        let JobQID = row["JobQID"];
        let JobQID_Name = row["JobQID_Name"];
        let Working = row["Working"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-JobQID_NameField">' + JobQID_Name + '</td>';

        newrowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (Working === 'True')
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" checked disabled="">';
        else
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" disabled="">';
        newrowdetails += '<label class="custom-control-label" for="' + iQID + '-WorkingField">&nbsp;</label>';
        newrowdetails += '</div></td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Employees_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Employees_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    
    $('#tbodyEmployees').prepend(newrowdetails);

}

function UpdateEmployeeRow(data) {
    
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenEmployee').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let ContactQID = row[3];
    let JobQID = row[4];    
    let ContactQID_Name = $('#inputhiddenContactName').val();
    let JobQID_Name = $('#inputhiddenJobName').val();
    let Working = row[16];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-ContactQID_NameField').text(ContactQID_Name);
    UpdRow.find('#' + iQID + '-JobQID_NameField').text(JobQID_Name);

    if (Working === 'True' || Working === true)
        UpdRow.find('#' + iQID + '-WorkingField').prop("checked", true);
    else
        UpdRow.find('#' + iQID + '-WorkingField').prop("checked", false);

}

//Delete
function Employees_Delete() {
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

    iQID = $('#inputhiddenEmployee').val();

    argument.push(iQID);//iQID  
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Del";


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
                let SaveResponse = response.d;
                $('#inputhiddenEmployee').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Employee, He/She is Already Used!', "Danger", "#divEmployees", "before");
                else {
                    Employees_Qry('Search');
                    AlertDissmissalText('Employee Deleted Successfully!', "Warning", "#divEmployees", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
    
}

function DeleteEmployee(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenEmployee').val(iQID);

}

//Qry
function Employees_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
      
    $("#EmployeeLoad").removeClass(["d-none"]);
    
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    //let ContactQID = jQuery('#SelectEmployee').val();
    //if (jQuery('#SelectEmployee').val() !== '') {
    //    ContactQID = jQuery('#SelectEmployee').val();
    //}
    //argument.push(ContactQID);//ContactQID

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
    //argument.push('');//iAccountQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    //argument.push('');//Top

    let selectWorking = $('#selectWorking  option:selected').val();   
   // let searchBy = $('#searchBy  option:selected').val();
    let where = '';   

    if (selectWorking !== null || selectWorking !== 'undefined') {
        if (selectWorking === 'Working')
            where = '[Working] = 1';
        else if (selectWorking === 'Not Working')
            where = '[Working] = 0';
    }
    //let searchbyinput = $('#inputSearch').val();
    //if (searchBy !== null || searchBy !== 'undefined') {
    //    if (searchBy === 'by iUID')
    //        where += ' AND [iUID] like \'' + searchbyinput + '\' ';
    //    else if (searchBy === 'by Name')
    //        //where += ' AND [ContactQID_Name] like \'%yasser%\' ';
    //        where += ' AND [ContactQID_Name] like \'%' + searchbyinput + '%\' ';
    //}

    if (where !== '')
        argument.push(where);
    else
        argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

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
                ShowEmployeesResults(response.d);
                ShowEmployees(response.d);
                $("#EmployeeLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
    
    
}

function ShowEmployeesResults(result) {


    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;
    

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowEmployees(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyEmployees').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID = row["ContactQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        let JobQID = row["JobQID"];
        let JobQID_Name = row["JobQID_Name"];
        let Working = row["Working"];

        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-JobQID_NameField">' + JobQID_Name + '</td>';

        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (Working === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" disabled="">';
        rowdetails += '<label class="custom-control-label" for="' + iQID + '-WorkingField">&nbsp;</label>';
        rowdetails += '</div></td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Employees_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Employees_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';               
                
    }
    $('#tbodyEmployees').append(rowdetails);     
    
}

//View
function Employees_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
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
   // argument.push('');//iAccountQID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                if (event === 'ViewCick') {
                    ViewEmployee(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteEmployee(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}

function ViewEmployee(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let ContactQID = row["ContactQID"];
    let JobQID = row["JobQID"];
    let LocationQID = row["LocationQID"];
    let DepartmentQID = row["DepartmentQID"];
    let CurrencyQID = row["CurrencyQID"];
    let ClassQID = row["ClassQID"];
    let CategoryQID = row["CategoryQID"];
    let DivisionQID = row["DivisionQID"];
    let SectorQID = row["SectorQID"];
    let SectionQID = row["SectionQID"];
    let GroupQID = row["GroupQID"];
    let Join = row["Join"];
    let Hiring = row["Hiring"];
    let Working = row["Working"];
    let iAccountQID = row["iAccountQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let JobQID_Name = row["JobQID_Name"];
    let LocationQID_Name = row["LocationQID_Name"];
    let DepartmentQID_Name = row["DepartmentQID_Name"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let ClassQID_Name = row["ClassQID_Name"];
    let CategoryQID_Name = row["CategoryQID_Name"];
    let DivisionQID_Name = row["DivisionQID_Name"];
    let SectorQID_Name = row["SectorQID_Name"];
    let SectionQID_Name = row["SectionQID_Name"];
    let GroupQID_Name = row["GroupQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    $('#fileUploadContianer').html('');
    $("#filesTab").removeClass(["disabled"]);

    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${iEntryTime}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);
    
    let EmptyLbl = 'This Field Is Empty';

    $('#inputhiddenEmployee').val(iQID);
    $('#inputhiddenContactName').val(ContactQID_Name);
    $('#inputhiddenJobName').val(JobQID_Name);
    $('#inputhiddenLocationName').val(LocationQID_Name);
    $('#inputhiddenDepartmentName').val(DepartmentQID_Name);
    $('#inputhiddenCurrencyName').val(CurrencyQID_Name);
    $('#inputhiddenClassName').val(ClassQID_Name);
    $('#inputhiddenCategoryName').val(CategoryQID_Name);
    $('#inputhiddenDivisionName').val(DivisionQID_Name);
    $('#inputhiddenSectorName').val(SectorQID_Name);
    $('#inputhiddenSectionName').val(SectionQID_Name);
    $('#inputhiddenGroupName').val(GroupQID_Name);

    if (Working === true || Working === 'True')
        $("#checkboxWorking").prop("checked", true);
    else
        $("#checkboxWorking").prop("checked", false);

    jQuery('#inputiUID').val(iUID);
    jQuery('#inputJoin').val(Join);
    $("#inputJoin").on('dp.change', function (e) {
        $(this).val(Join);
    });
    jQuery('#inputHiring').val(Hiring);
    $("#inputHiring").on('dp.change', function (e) {
        $(this).val(Hiring);
    });

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelCurrencyQID').text(CurrencyQID);
    jQuery('#labelContactQID').text(ContactQID);
    jQuery('#labelJobQID').text(JobQID);
    jQuery('#labelLocationQID').text(LocationQID);
    jQuery('#labelDepartmentQID').text(DepartmentQID);
    jQuery('#labelClassQID').text(ClassQID);
    jQuery('#labelCategoryQID').text(CategoryQID);
    jQuery('#labelDivisionQID').text(DivisionQID);
    jQuery('#labelSectorQID').text(SectorQID);
    jQuery('#labelSectionQID').text(SectionQID);
    jQuery('#labelGroupQID').text(GroupQID);

    if (CurrencyQID === '')
        jQuery('#labelCurrencyQID').text(EmptyLbl);
    if (ContactQID === '')
        jQuery('#labelContactQID').text(EmptyLbl);
    if (JobQID === '')
        jQuery('#labelJobQID').text(EmptyLbl);
    if (LocationQID === '')
        jQuery('#labelLocationQID').text(EmptyLbl);
    if (DepartmentQID === '')
        jQuery('#labelDepartmentQID').text(EmptyLbl);
    if (ClassQID === '')
        jQuery('#labelClassQID').text(EmptyLbl);
    if (CategoryQID === '')
        jQuery('#labelCategoryQID').text(EmptyLbl);
    if (DivisionQID === '')
        jQuery('#labelDivisionQID').text(EmptyLbl);
    if (SectorQID === '')
        jQuery('#labelSectorQID').text(EmptyLbl);
    if (SectionQID === '')
        jQuery('#labelSectionQID').text(EmptyLbl);
    if (GroupQID === '')
        jQuery('#labelGroupQID').text(EmptyLbl);


    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ContactQID = row["ContactQID"];
    let JobQID = row["JobQID"];
    let LocationQID = row["LocationQID"];
    let DepartmentQID = row["DepartmentQID"];
    let CurrencyQID = row["CurrencyQID"];
    let ClassQID = row["ClassQID"];
    let CategoryQID = row["CategoryQID"];
    let DivisionQID = row["DivisionQID"];
    let SectorQID = row["SectorQID"];
    let SectionQID = row["SectionQID"];
    let GroupQID = row["GroupQID"];

    let ContactQID_Name = row["ContactQID_Name"];
    let JobQID_Name = row["JobQID_Name"];
    let LocationQID_Name = row["LocationQID_Name"];
    let DepartmentQID_Name = row["DepartmentQID_Name"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let ClassQID_Name = row["ClassQID_Name"];
    let CategoryQID_Name = row["CategoryQID_Name"];
    let DivisionQID_Name = row["DivisionQID_Name"];
    let SectorQID_Name = row["SectorQID_Name"];
    let SectionQID_Name = row["SectionQID_Name"];
    let GroupQID_Name = row["GroupQID_Name"];

   
    if (ContactQID !== "") {
        let contactoption = '<option id="selectedContactOption" value="' + ContactQID + '" disapled>' + ContactQID_Name + '</option>\n';
        jQuery('#SelectContact').append(contactoption);
        jQuery('#SelectContact').val(ContactQID);
        $("#SelectContact").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
    
    if (DepartmentQID !== "") {
        let departmentoption = '<option id="selectedDepartmentOption" value="' + DepartmentQID + '" disapled>' + DepartmentQID_Name + '</option>\n';
        jQuery('#SelectDepartment').append(departmentoption);
        jQuery('#SelectDepartment').val(DepartmentQID);
        $("#SelectDepartment").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (CurrencyQID !== "") {
        let currencyoption = '<option id="selectedCurrencyOption" value="' + CurrencyQID + '" disapled>' + CurrencyQID_Name + '</option>\n';
        jQuery('#SelectCurrency').append(currencyoption);
        jQuery('#SelectCurrency').val(CurrencyQID);
        $("#SelectCurrency").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }    
    

    if (JobQID !== "") {
        let joboption = '<option id="selectedJobOption" value="' + JobQID + '" disapled>' + JobQID_Name + '</option>\n';
        jQuery('#SelectJob').append(joboption);
        jQuery('#SelectJob').val(JobQID);
        $("#SelectJob").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
   
    
    if (GroupQID !== "") {
        let groupoption = '<option id="selectedGroupOption" value="' + GroupQID + '" disapled>' + GroupQID_Name + '</option>\n';
        jQuery('#SelectGroup').append(groupoption);
        jQuery('#SelectGroup').val(GroupQID);
        $("#SelectGroup").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
    

    if (SectionQID !== "") {
        let sectionoption = '<option id="selectedSectionOption" value="' + SectionQID + '" disapled>' + SectionQID_Name + '</option>\n';
        jQuery('#SelectSection').append(sectionoption);
        jQuery('#SelectSection').val(SectionQID);
        $("#SelectSection").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
    
    if (SectorQID !== "") {
        let sectoroption = '<option id="selectedSectorOption" value="' + SectorQID + '" disapled>' + SectorQID_Name + '</option>\n';
        jQuery('#SelectSector').append(sectoroption);
        jQuery('#SelectSector').val(SectorQID);
        $("#SelectSector").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
   
   
    if (DivisionQID !== "") {
        let divisionoption = '<option id="selectedDivisionOption" value="' + DivisionQID + '" disapled>' + DivisionQID_Name + '</option>\n';
        jQuery('#SelectDivision').append(divisionoption);
        jQuery('#SelectDivision').val(DivisionQID);
        $("#SelectDivision").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
    

    if (CategoryQID !== "") {
        let categoryoption = '<option id="selectedCategoryOption" value="' + CategoryQID + '" disapled>' + CategoryQID_Name + '</option>\n';
        jQuery('#SelectCategory').append(categoryoption);
        jQuery('#SelectCategory').val(CategoryQID);
        $("#SelectCategory").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (ClassQID !== "") {
        let classoption = '<option id="selectedClassOption" value="' + ClassQID + '" disapled>' + ClassQID_Name + '</option>\n';
        jQuery('#SelectClass').append(classoption);
        jQuery('#SelectClass').val(ClassQID);
        $("#SelectClass").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
   
    
    if (LocationQID !== "") {
        let locationoption = '<option id="selectedlocationoption" value="' + LocationQID + '" disapled>' + LocationQID_Name + '</option>\n';
        jQuery('#SelectLocation').append(locationoption);
        jQuery('#SelectLocation').val(LocationQID);
        $("#SelectLocation").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

//Clear
function clearForm() {
    $('#fileUploadContianer').html('');
    $("#filesTab").addClass(["disabled"]);

    $("#checkboxWorking").prop("checked", true);
    jQuery('#inputiUID').val("");
    jQuery('#inputJoin').val("");
    jQuery('#inputHiring').val("");
    
    $("#SelectDepartment").val($("#SelectDepartment option:first").val());
    $("#SelectDepartment").trigger('change');
    jQuery('#selectedDepartmentOption').remove();
    //jQuery('#optgroupdepartmentoptions').remove();
    
    $("#SelectCurrency").val($("#SelectCurrency option:first").val());
    $("#SelectCurrency").trigger('change');
    jQuery('#selectedCurrencyOption').remove();
    //jQuery('#optgroupcurrencyoptions').remove();

    $("#SelectContact").val($("#SelectContact option:first").val());
    $("#SelectContact").trigger('change');
    jQuery('#selectedContactOption').remove();
    //jQuery('#optgroupcontactoptions').remove();

    //jQuery('#SelectEmployee').val($("#SelectEmployee option:first").val());
    //$("#SelectEmployee").trigger('change');

    $("#SelectJob").val($("#SelectJob option:first").val());
    $("#SelectJob").trigger('change');
    jQuery('#selectedJobOption').remove();
    //jQuery('#optgroupjoboptions').remove();

    $("#SelectGroup").val($("#SelectGroup option:first").val());
    $("#SelectGroup").trigger('change');
    jQuery('#selectedGroupOption').remove();
    //jQuery('#optgroupgroupoptions').remove();
   
    $("#SelectSection").val($("#SelectSection option:first").val());
    $("#SelectSection").trigger('change');
    jQuery('#selectedSectionOption').remove();    
    //jQuery('#optgroupsectionoptions').remove();

    $("#SelectSector").val($("#SelectSector option:first").val());
    $("#SelectSector").trigger('change');
    jQuery('#selectedSectorOption').remove(); 
    //jQuery('#optgroupsectoroptions').remove();
    
   
    $("#SelectDivision").val($("#SelectDivision option:first").val());
    $("#SelectDivision").trigger('change');
    jQuery('#selectedDivisionOption').remove();
    //jQuery('#optgroupdivisionoptions').remove();

    $("#SelectCategory").val($("#SelectCategory option:first").val());
    $("#SelectCategory").trigger('change');
    jQuery('#selectedCategoryOption').remove();
    //jQuery('#optgroupcategoryoptions').remove();

    $("#SelectClass").val($("#SelectClass option:first").val());
    $("#SelectClass").trigger('change');
    jQuery('#selectedClassOption').remove();   
    //jQuery('#optgroupclassoptions').remove();

    $("#SelectLocation").val($("#SelectLocation option:first").val());
    $("#SelectLocation").trigger('change');
    jQuery('#selectedlocationoption').remove(); 
    //jQuery('#optgrouplocationoptions').remove(); 

    $('#inputhiddenEmployee').val('');
}

//init
function InitEmployees() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                Employees_Qry('load');
                initselect();
                $("#checkboxWorking").prop("checked", true);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function initselect() {
    
    selectJobCommands();
    selectLocationCommands();
    selectDepartmentCommands();
    selectCurrencyCommands();
    selectClassCommands();
    selectCategoryCommands();
    selectDivisionCommands();
    selectSectorCommands();
    selectSectionCommands();
    selectGroupCommands();
}