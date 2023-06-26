
//DepartmentQID
function selectDepartmentCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let department = jQuery('#SelectDepartment').val();

    if (department !== 'Load') {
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
    argument.push('');//DepartmentQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Qry";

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
                initDepartmentCommands(response.d);
                $("#loadDepartment").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDepartment", "after");
            }
        });


}

function initDepartmentCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDepartment", "after");
        return;
    }

    let departmentoption = '<optgroup id="optgroupdepartmentoptions" label="Department List">\n';

    if (rows.iData.length === 0) {
        departmentoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let DepartmentName = row["Name"];
        departmentoption += '<option value="' + iQID + '">' + DepartmentName + '</option>\n';
    }
    departmentoption += '</optgroup>';
    jQuery('#SelectDepartment').append(departmentoption);
}

function initDepartmentQID(argu) {
    jQuery('#labelDepartmentQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelDepartmentQID').text('Please Select DepartmentQID');
        $("#loadDepartment").removeClass(["d-none"]);
    }
}


