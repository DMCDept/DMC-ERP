//ContactQID
function selectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let contact = jQuery('#SelectContact').val();

    if (contact !== 'Load') {
        return;
    }

    //jQuery('#loadContactOption').remove();

    $("#loadContact").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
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
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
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
                initContactCommands(response.d);
                //jQuery('#loadContact').addClass('d-none');
                jQuery('#loadContact').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "after");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "after");
        return;
    }

    jQuery('#optgroupcontactoptions').remove();
    let contactoption = '<optgroup id="optgroupcontactoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        contactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactName = row["Name"];
        contactoption += '<option value="' + iQID + '">' + ContactName + '</option>\n';
    }
    contactoption += '</optgroup>';
    jQuery('#SelectContact').append(contactoption);
}

/*//function getContactQID(argu) {
//    jQuery('#labelContactQID').text(argu);
//    if (argu === "Load") {
//        jQuery('#labelContactQID').text('Please Select ContactQID');
//        jQuery('#loadContact').removeClass('d-none');
//    }
//}
*/

//LocationQID
function selectLocationCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let location = jQuery('#SelectLocation').val();

    //if (location !== 'Load') { 
    //    return;
    //}

    //jQuery('#loadlocationoption').remove();
    $("#loadLocation").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                initLocationCommands(response.d);
                //jQuery('#loadLocation').addClass('d-none');
                jQuery('#loadLocation').addClass(["d-none"]);                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectLocation", "after");
            }
        });


}

function initLocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectLocation", "before");
        return;
    }


    jQuery('#optgrouplocationoptions').remove();

    let locationoption = '<optgroup id="optgrouplocationoptions" label="Location List">\n';

    if (rows.iData.length === 0) {
        locationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let LocationQID_Name = row["Name"];
        locationoption += '<option value="' + iQID + '">' + LocationQID_Name + '</option>\n';
    }
    locationoption += '</optgroup>';
    jQuery('#SelectLocation').append(locationoption);
    
}

/*function getLocationQID(argu) {
//    jQuery('#labelLocationQID').text(argu);
//    if (argu === "Load") {
//        jQuery('#labelLocationQID').text('Please Select LocationQID');
//        jQuery('#loadLocation').removeClass('d-none');
//    }
}*/

//DepartmentQID
function selectDepartmentCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let department = jQuery('#SelectDepartment').val();

    //if (department !== 'Load') {
    //    return;
    //}

    //jQuery('#loadDepartmentOption').remove();

    $("#loadDepartment").removeClass(["d-none"]);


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
    argument.push('');//iAccountQID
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
                //jQuery('#loadDepartment').addClass('d-none');
                jQuery("#loadDepartment").addClass(["d-none"]);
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

    jQuery('#optgroupdepartmentoptions').remove();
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

/*function getDepartmentQID(argu) {
    jQuery('#labelDepartmentQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelDepartmentQID').text('Please Select DepartmentQID');
        jQuery('#loadDepartment').removeClass('d-none');
    }
}*/

//CurrencyQID
function selectCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let currency = jQuery('#SelectCurrency').val();

    //if (currency !== 'Load') {
    //    return;
    //}

    //jQuery('#loadCurrencyOption').remove();

    $("#loadCurrency").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";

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
                initCurrencyCommands(response.d);
                //jQuery('#loadCurrency').addClass('d-none');
                jQuery('#loadCurrency').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrency", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrency", "after");
        return;
    }

    jQuery('#optgroupcurrencyoptions').remove();
    let currencyoption = '<optgroup id="optgroupcurrencyoptions" label="currency List">\n';

    if (rows.iData.length === 0) {
        currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CountryQID = row["CountryQID"];
        let iUID = row["iUID"];
        let currencyName = row["Name"];
        currencyoption += '<option value="' + iQID + '">' + currencyName + '</option>\n';
    }
    currencyoption += '</optgroup>';
    jQuery('#SelectCurrency').append(currencyoption);
}

/*function getCurrencyQID(argu) {
    jQuery('#labelCurrencyQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelCurrencyQID').text('Please Select CurrencyQID');
        jQuery('#loadCurrency').removeClass('d-none');
    }
}*/

//JobQID
function selectJobCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let job = jQuery('#SelectJob').val();

    //if (job !== 'Load') {
    //    return;
    //}

    //jQuery('#loadJobOption').remove();

    $("#loadJob").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//JobQID
    argument.push('');//iAccountQID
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
                initJobCommands(response.d);
                //jQuery('#loadJob').addClass('d-none');
                jQuery('#loadJob').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectJob", "after");
            }
        });


}

function initJobCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectJob", "after");
        return;
    }

    jQuery('#optgroupjoboptions').remove();
    let joboption = '<optgroup id="optgroupjoboptions" label="Job List">\n';

    if (rows.iData.length === 0) {
        joboption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let JobName = row["Name"];
        joboption += '<option value="' + iQID + '">' + JobName + '</option>\n';
    }
    joboption += '</optgroup>';
    jQuery('#SelectJob').append(joboption);
}

/*function getJobQID(argu) {
    jQuery('#labelJobQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelJobQID').text('Please Select JobQID');
        jQuery('#loadJob').removeClass('d-none');
    }
}*/

//GroupQID
function selectGroupCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let group = jQuery('#SelectGroup').val();

    //if (group !== 'Load') {
    //    return;
    //}

    //jQuery('#loadGroupOption').remove();

    $("#loadGroup").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Groups.asmx/iHrE_Groups_Sp_Qry";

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
                initGroupCommands(response.d);
                //jQuery('#loadGroup').addClass('d-none');
                jQuery('#loadGroup').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGroup", "after");
            }
        });


}

function initGroupCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGroup", "after");
        return;
    }

    jQuery('#optgroupgroupoptions').remove();
    let groupoption = '<optgroup id="optgroupgroupoptions" label="Group List">\n';

    if (rows.iData.length === 0) {
        groupoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GroupName = row["Name"];
        groupoption += '<option value="' + iQID + '">' + GroupName + '</option>\n';
    }
    groupoption += '</optgroup>';
    jQuery('#SelectGroup').append(groupoption);
}

/*function getGroupQID(argu) {
    jQuery('#labelGroupQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelGroupQID').text('Please Select GroupQID');
        jQuery('#loadGroup').removeClass('d-none');
    }
}*/

//SectionQID
function selectSectionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let section = jQuery('#SelectSection').val();

    //if (section !== 'Load') {
    //    return;
    //}

    //jQuery('#loadSectionOption').remove();

    $("#loadSection").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Sections.asmx/iHrE_Sections_Sp_Qry";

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
                initSectionCommands(response.d);
                //jQuery('#loadSection').addClass('d-none');
                jQuery('#loadSection').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSection", "after");
            }
        });


}

function initSectionCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSection", "after");
        return;
    }

    jQuery('#optgroupsectionoptions').remove();
    let sectionoption = '<optgroup id="optgroupsectionoptions" label="Section List">\n';

    if (rows.iData.length === 0) {
        sectionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let SectionName = row["Name"];
        sectionoption += '<option value="' + iQID + '">' + SectionName + '</option>\n';
    }
    sectionoption += '</optgroup>';
    jQuery('#SelectSection').append(sectionoption);
}

/*function getSectionQID(argu) {
    jQuery('#labelSectionQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelSectionQID').text('Please Select SectionQID');
        jQuery('#loadSection').removeClass('d-none');
    }
}*/

//SectorQID
function selectSectorCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let sector = jQuery('#SelectSector').val();

    //if (sector !== 'Load') {
    //    return;
    //}

    //jQuery('#loadSectorOption').remove();

    $("#loadSector").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Sectors.asmx/iHrE_Sectors_Sp_Qry";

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
                initSectorCommands(response.d);
                //jQuery('#loadSector').addClass('d-none');
                jQuery('#loadSector').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSector", "after");
            }
        });


}

function initSectorCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSector", "after");
        return;
    }

    jQuery('#optgroupsectoroptions').remove();
    let sectoroption = '<optgroup id="optgroupsectoroptions" label="Sector List">\n';

    if (rows.iData.length === 0) {
        sectoroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let SectorName = row["Name"];
        sectoroption += '<option value="' + iQID + '">' + SectorName + '</option>\n';
    }
    sectoroption += '</optgroup>';
    jQuery('#SelectSector').append(sectoroption);
}

/*function getSectorQID(argu) {
    jQuery('#labelSectorQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelSectorQID').text('Please Select SectorQID');
        jQuery('#loadSector').removeClass('d-none');
    }
}*/

//DivisionQID
function selectDivisionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let division = jQuery('#SelectDivision').val();

    //if (division !== 'Load') {
    //    return;
    //}

    //jQuery('#loadDivisionOption').remove();

    $("#loadDivision").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Divisions.asmx/iHrE_Divisions_Sp_Qry";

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
                initDivisionCommands(response.d);
                //jQuery('#loadDivision').addClass('d-none');
                jQuery('#loadDivision').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDivision", "after");
            }
        });


}

function initDivisionCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDivision", "after");
        return;
    }

    jQuery('#optgroupdivisionoptions').remove();
    let divisionoption = '<optgroup id="optgroupdivisionoptions" label="Division List">\n';

    if (rows.iData.length === 0) {
        divisionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let DivisionName = row["Name"];
        divisionoption += '<option value="' + iQID + '">' + DivisionName + '</option>\n';
    }
    divisionoption += '</optgroup>';
    jQuery('#SelectDivision').append(divisionoption);
}

/*function getDivisionQID(argu) {
    jQuery('#labelDivisionQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelDivisionQID').text('Please Select DivisionQID');
        jQuery('#loadDivision').removeClass('d-none');
    }
}*/

//CategoryQID
function selectCategoryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let category = jQuery('#SelectCategory').val();

    //if (category !== 'Load') {
    //    return;
    //}

    //jQuery('#loadCategoryOption').remove();

    $("#loadCategory").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Categories.asmx/iHrE_Categories_Sp_Qry";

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
                initCategoryCommands(response.d);
                //jQuery('#loadCategory').addClass('d-none');
                jQuery('#loadCategory').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCategory", "after");
            }
        });


}

function initCategoryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCategory", "after");
        return;
    }

    jQuery('#optgroupcategoryoptions').remove();
    let categoryoption = '<optgroup id="optgroupcategoryoptions" label="Category List">\n';

    if (rows.iData.length === 0) {
        categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CategoryName = row["Name"];
        categoryoption += '<option value="' + iQID + '">' + CategoryName + '</option>\n';
    }
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
}

/*function getCategoryQID(argu) {
    jQuery('#labelCategoryQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelCategoryQID').text('Please Select CategoryQID');
        jQuery('#loadCategory').removeClass('d-none');
    }
}
*/

//ClassQID
function selectClassCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let classification = jQuery('#SelectClass').val();

    //if (classification !== 'Load') {
    //    return;
    //}

    //jQuery('#loadClassOption').remove();

    $("#loadClass").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Classes.asmx/iHrE_Classes_Sp_Qry";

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
                initClassCommands(response.d);
                //jQuery('#loadClass').addClass('d-none');
                jQuery('#loadClass').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClass", "after");
            }
        });


}

function initClassCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClass", "after");
        return;
    }

    jQuery('#optgroupclassoptions').remove();
    let classoption = '<optgroup id="optgroupclassoptions" label="Classification List">\n';

    if (rows.iData.length === 0) {
        classoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ClassName = row["Name"];
        classoption += '<option value="' + iQID + '">' + ClassName + '</option>\n';
    }
    classoption += '</optgroup>';
    jQuery('#SelectClass').append(classoption);
}

/*function getClassQID(argu) {
    jQuery('#labelClassQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelClassQID').text('Please Select ClassQID');
        jQuery('#loadClass').removeClass('d-none');
    }
}*/
