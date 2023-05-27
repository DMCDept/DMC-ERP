jQuery(window).ready(
    function () {
        InitMultiTransfer();
    }
);

//object checklist
function object_Qry() {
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
    argument.push('');//iQID   
    argument.push('');//CurrencyQID
    let EmployeeQID = $('#SelectEmployeeQID').val();
    argument.push('');//EmployeeQID
    let LocationQID = $('#SelectLocationQID').val();
    argument.push(LocationQID);//LocationQID
    let DepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID

    argument.push('');//CategoryQID
    argument.push('');//GroupQID

    argument.push('');//Top

    if(EmployeeQID !== '')
    {
        let Where = '[EmployeeQID] = \'' + EmployeeQID + '\' OR EXISTS(SELECT * from [iHrO].[Object_Employees] WHERE [iQID] = [ObjectQID] AND [EmployeeQID] = \'' + EmployeeQID + '\')';
        argument.push(Where); // Where
    }

    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Qry";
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
                Showobject(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function Showobject(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#checkBox_list').html('');


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmp_vocation", "before");
        return;
    }

    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];

        $('#inputhiddenObjectQID').val(iQID);
        rowdetails += '<div class="col-md-12">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + iQID + '">"' + iUID + ' - ' + Name + '"</label>'
        rowdetails += '</div>'
        rowdetails += '</div>'


    }

    $('#checkBox_list').append(rowdetails);

}

//object ins
function object_ins() {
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
    argument.push('');// ref ObjectQID,
    argument.push('');//EmployeeQID,
    argument.push('');//SID,

    let inputFromDate = $('#inputFromDate').val();
    argument.push(inputFromDate);//DateFrom,
    let inputOutDate = $('#inputOutDate').val();
    argument.push(inputOutDate);//DateTo,

    argument.push('');//Value,
    argument.push('');//LocalValue,
    argument.push('');//CurrencyQID,
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,
    argument.push('');//OutOfService,
    argument.push('');//iAccountQID,
    argument.push('');//iEntry,
    argument.push('');//iEntryTime,
    argument.push('');//iEntrySystem,
    argument.push('');//iEntryDevice,
    argument.push('');//iUser,
    argument.push('');//ref iMessage,
    argument.push('');//ref iMessageText

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Employees.asmx/iHrO_Object_Employees_Ins";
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
                ins_object(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function ins_object(result) {
    alert("object_ins()")
}

//object del
function object_del() {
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
    argument.push('');//ObjectQID,
    argument.push('');//EmployeeQID,
    argument.push('');//SID,
    argument.push('');//iDeleteRelatedData,
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Employees.asmx/iHrO_Object_Employees_del";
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
                del_object(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function del_object(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#checkBox_list').html('');


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmp_vocation", "before");
        return;
    }

    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];

        // 
        rowdetails += '<div class="col-md-12">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + iQID + '">"' + iUID + ' - ' + Name + '"</label>'
        rowdetails += '</div>'
        rowdetails += '</div>'


    }

    $('#checkBox_list').append(rowdetails);

}

//Transfer
function ObjectTransfer() {
    //Employee_checkBox_list
    //checkBox_list
    jQuery('#transView').html('');
    jQuery('#checkBox_list input[type=checkbox]:checked').each
        (
            function () {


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
                let object = $(this).attr('id');
                argument.push(object);//iQID

                var data = { Credential: arr, Data: argument };
                var datastr = JSON.stringify(data);
                var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Object_setFree";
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
                            showFreeObjects(response.d);
                            tranferToEmployee(object);
                        }

                       
                    })
                $(this).prop("checked", false);
            }

    )
    
}
function showFreeObjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;

    let rowdetails = '';
    rowdetails = '<div class="col-md-12">'
    rowdetails += '<div class="modal-header bg-danger text-white">'
    rowdetails += '<label class="custom-control-label" for="">'
    rowdetails += msg
    rowdetails += ' + Free Object'
    rowdetails += '</label > '
    rowdetails += '</div>'
    rowdetails += '</div>'
    $('#transView').append(rowdetails);
               
    

}
function tranferToEmployee(object) {
    let ObjectID = object;

     jQuery('#Employee_checkBox_list input[type=checkbox]:checked').each
        (

            function () {

                let EmployeeQID = $(this).attr('id');
                objectTransfer(ObjectID, EmployeeQID);
            }
                    
     )

}
function objectTransfer(ObjectID, EmployeeID)
{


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
    argument.push(ObjectID);// ref ObjectQID,
    argument.push(EmployeeID);//EmployeeQID,
    argument.push('');//SID,

    let inputFromDate = $('#inputFromDate').val();
    argument.push(inputFromDate);//DateFrom,
    let inputOutDate = $('#inputOutDate').val();
    argument.push(inputOutDate);//DateTo,

    argument.push('');//Value,
    argument.push('');//LocalValue,
    argument.push('');//CurrencyQID,
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,
    argument.push('');//OutOfService,
    argument.push('');//iAccountQID,
    argument.push('');//iEntry,
    argument.push('');//iEntryTime,
    argument.push('');//iEntrySystem,
    argument.push('');//iEntryDevice,
    argument.push('');//iUser,
    argument.push('');//ref iMessage,
    argument.push('');//ref iMessageText

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Employees.asmx/iHrO_Object_Employees_Ins";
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
                var rows = JSON.parse(response.d);

                var msg = rows.iMessage;

                let rowdetails = '';
                rowdetails = '<div class="col-md-12">'
                rowdetails += '<div class="modal-header bg-danger text-white">'
                rowdetails += '<label class="custom-control-label" for="">'
                rowdetails += msg
                rowdetails += '</label > '
                rowdetails += '</div>'
                rowdetails += '</div>'
                $('#transView').append(rowdetails);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}

//to Employee
function to_Employees_object_Filter_Qry() {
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

    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//JobQID
    let LocationQID = $('#SelectLocationQID').val();
    argument.push(LocationQID);//LocationQID
    let DepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID
    argument.push('');//CurrencyQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//Top
    let ObjectQID = $('#inputhiddenObjectQID').val();
    argument.push('iQID IN (Select EmployeeQID From [iHrO].[Object_Employees] WHERE ObjectQID = \'' + ObjectQID + '\' )');//Where

    let SearchEmployee = $('#inputSearchEmployee').val();
    argument.push(SearchEmployee);//SearchKey,
    argument.push('');//OrderByExpression,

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
                initToEmployeeobjectFilterCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });

}
function initToEmployeeobjectFilterCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#Employee_checkBox_list').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmp_vocation", "before");
        return;
    }


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let EmployeeBuID = row["iQID"];
        let iUID = row["iUID"];
        let FullName = row["ContactQID_Name"];

        // 
        rowdetails += '<div class="col-md-12">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + EmployeeBuID.trim() + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + EmployeeBuID.trim() + '">' + iUID + ' - ' + FullName + '</label>'
        rowdetails += '</div>'
        rowdetails += '</div >'


    }

    $('#Employee_checkBox_list').append(rowdetails);

}
//init
function InitMultiTransfer() {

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
                Employees_Qry();
                Departments_Qry();
                Locations_Qry();
                to_Departments_Qry();
                to_Locations_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}