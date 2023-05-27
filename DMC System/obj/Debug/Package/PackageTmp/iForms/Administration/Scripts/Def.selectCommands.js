// Classification Tab select Commands
//------------------------Employee 

//BirthZoneQID
function selectBirthZonesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let zone = jQuery('#SelectBirthZone').val();

    if (zone === 'Clear') {
        return;
    }
    else if (zone !== 'Load') {
        //alert(zone);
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
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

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
                initBirthZonesCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBirthZone", "after");
            }
        });


}

function initBirthZonesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBirthZone", "after");
        return;
    }

    jQuery('#optgroupBirthZoneOptions').remove();
    let zoneoption = '<optgroup id="optgroupBirthZoneOptions" label="Zones List">\n';

    if (rows.iData.length === 0) {
        zoneoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ZoneName = row["Name"];
        let Information = row["Information"];
        let SpatialAddress = row["SpatialAddress"];
        let ZoneQID = row["ZoneQID"];
        let iLevel = row["iLevel"];
        let iSub = row["iSub"];
        let iPath = row["iPath"];
        zoneoption += '<option value="' + iQID + '">' + ZoneName + '</option>\n';
    }
    zoneoption += '</optgroup>';
    jQuery('#SelectBirthZone').append(zoneoption);
}

function getBirthZoneQID(argu) {
    jQuery('#labelBirthZoneQID').text(argu);
    if (argu === "Clear") jQuery('#labelBirthZoneQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelBirthZoneQID').text('Please Select BirthZoneQID');
}

//MaritalQID
function selectMaritalCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let marital = jQuery('#SelectMarital').val();

    if (marital === 'Clear') {
        return;
    }
    else if (marital !== 'Load') {
        //alert(zone);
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
    argument.push('');
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Marital.asmx/iCnt_Marital_Sp_Qry";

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
                initMaritalCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectMarital", "after");
            }
        });


}

function initMaritalCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectMarital", "after");
        return;
    }

    jQuery('#optgroupMaritalOptions').remove();
    let maritaloption = '<optgroup id="optgroupMaritalOptions" label="Marital List">\n';

    if (rows.iData.length === 0) {
        maritaloption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let MaritalName = row["Name"];
        maritaloption += '<option value="' + iQID + '">' + MaritalName + '</option>\n';
    }
    maritaloption += '</optgroup>';
    jQuery('#SelectMarital').append(maritaloption);
}

function getMaritalQID(argu) {
    jQuery('#labelMaritalQID').text(argu);
    if (argu === "Clear") jQuery('#labelMaritalQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelMaritalQID').text('Please Select MaritalQID');
}

//MilitaryQID
function selectMilitaryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let military = jQuery('#SelectMilitary').val();

    if (military === 'Clear') {
        return;
    }
    else if (military !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Military.asmx/iCnt_Military_Sp_Qry";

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
                initMilitaryCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectMilitary", "after");
            }
        });


}

function initMilitaryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectMilitary", "after");
        return;
    }

    jQuery('#optgroupMilitaryOptions').remove();
    let militaryoption = '<optgroup id="optgroupMilitaryOptions" label="Marital List">\n';

    if (rows.iData.length === 0) {
        militaryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let MilitaryName = row["Name"];
        militaryoption += '<option value="' + iQID + '">' + MilitaryName + '</option>\n';
    }
    militaryoption += '</optgroup>';
    jQuery('#SelectMilitary').append(militaryoption);
}

function getMilitaryQID(argu) {
    jQuery('#labelMilitaryQID').text(argu);
    if (argu === "Clear") jQuery('#labelMilitaryQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelMilitaryQID').text('Please Select MilitaryQID');
}

//ReligionQID
function selectReligionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let religion = jQuery('#SelectReligion').val();

    if (religion === 'Clear') {
        return;
    }
    else if (religion !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Religion.asmx/iCnt_Religions_Sp_Qry";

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
                initReligionCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectReligion", "after");
            }
        });


}

function initReligionCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectReligion", "after");
        return;
    }

    jQuery('#optgroupReligionOptions').remove();
    let religionoption = '<optgroup id="optgroupReligionOptions" label="Religion List">\n';

    if (rows.iData.length === 0) {
        religionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ReligionName = row["Name"];
        religionoption += '<option value="' + iQID + '">' + ReligionName + '</option>\n';
    }
    religionoption += '</optgroup>';
    jQuery('#SelectReligion').append(religionoption);
}

function getReligionQID(argu) {
    jQuery('#labelReligionQID').text(argu);
    if (argu === "Clear") jQuery('#labelReligionQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelReligionQID').text('Please Select ReligionQID');
}

//JobQID
function selectJobCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let job = jQuery('#SelectJob').val();

    if (job === 'Clear') {
        return;
    }
    else if (job !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Jobs.asmx/iCnt_Jobs_Sp_Qry";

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

    jQuery('#optgroupReligionOptions').remove();
    let joboption = '<optgroup id="optgroupReligionOptions" label="Job List">\n';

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

function getJobQID(argu) {
    jQuery('#labelJobQID').text(argu);
    if (argu === "Clear") jQuery('#labelJobQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelJobQID').text('Please Select JobQID');
}

//BloodGroupQID
function selectBloodGroupCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let job = jQuery('#SelectBloodGroup').val();

    if (job === 'Clear') {
        return;
    }
    else if (job !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/BloodGroups.asmx/iCnt_Blood_Groups_Sp_Qry";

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
                initBloodGroupCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBloodGroup", "after");
            }
        });


}

function initBloodGroupCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBloodGroup", "after");
        return;
    }

    jQuery('#optgroupBloodGroupOptions').remove();
    let bloodGroupoption = '<optgroup id="optgroupBloodGroupOptions" label="Blood Group List">\n';

    if (rows.iData.length === 0) {
        bloodGroupoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let BloodGroup_Name = row["Name"];
        bloodGroupoption += '<option value="' + iQID + '">' + BloodGroup_Name + '</option>\n';
    }
    bloodGroupoption += '</optgroup>';
    jQuery('#SelectBloodGroup').append(bloodGroupoption);
}

function getBloodGroupQID(argu) {
    jQuery('#labelBloodGroupQID').text(argu);
    if (argu === "Clear") jQuery('#labelBloodGroupQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelBloodGroupQID').text('Please Select BloodGroupQID');
}

//----------------------------Customer

//BusinessQID
function selectBusinessCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let business = jQuery('#SelectBusiness').val();

    if (business === 'Clear') {
        return;
    }
    else if (business !== 'Load') {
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
    argument.push('');//BusinessQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Business.asmx/iCnt_Business_Sp_Qry";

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
                initBusinessCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBusiness", "after");
            }
        });


}

function initBusinessCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBusiness", "after");
        return;
    }

    jQuery('#optgroupBusinessOptions').remove();
    let businessoption = '<optgroup id="optgroupBusinessOptions" label="Business List">\n';

    if (rows.iData.length === 0) {
        businessoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let BusinessName = row["Name"];
        businessoption += '<option value="' + iQID + '">' + BusinessName + '</option>\n';
    }
    businessoption += '</optgroup>';
    jQuery('#SelectBusiness').append(businessoption);
}

function getBusinessQID(argu) {
    jQuery('#labelBusinessQID').text(argu);
    if (argu === "Clear") jQuery('#labelBusinessQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelBusinessQID').text('Please Select BusinessQID');
}

//------------------------All

//TemplateQID
function selectTemplateCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let template = jQuery('#SelectTemplate').val();

    if (template === 'Clear') {
        return;
    }
    else if (template !== 'Load') {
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
    argument.push('');//TemplateQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Templates.asmx/iCnt_Templates_Sp_Qry";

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
                initTemplateCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectTemplate", "after");
            }
        });


}

function initTemplateCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectTemplate", "after");
        return;
    }

    jQuery('#optgroupTemplateOptions').remove();
    let templateoption = '<optgroup id="optgroupTemplateOptions" label="Template List">\n';

    if (rows.iData.length === 0) {
        templateoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TemplateName = row["Name"];
        templateoption += '<option value="' + iQID + '">' + TemplateName + '</option>\n';
    }
    templateoption += '</optgroup>';
    jQuery('#SelectTemplate').append(templateoption);
}

function getTemplateQID(argu) {
    jQuery('#labelTemplateQID').text(argu);
    if (argu === "Clear") jQuery('#labelTemplateQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelTemplateQID').text('Please Select TemplateQID');
}

//GroupQID
function selectGroupCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let group = jQuery('#SelectGroup').val();

    if (group === 'Clear') {
        return;
    }
    else if (group !== 'Load') {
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
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Groups.asmx/iCnt_Groups_Sp_Qry";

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

    jQuery('#optgroupGroupOptions').remove();
    let groupoption = '<optgroup id="optgroupGroupOptions" label="Group List">\n';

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

function getGroupQID(argu) {
    jQuery('#labelGroupQID').text(argu);
    if (argu === "Clear") jQuery('#labelGroupQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelGroupQID').text('Please Select GroupQID');
}

//SectionQID
function selectSectionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let section = jQuery('#SelectSection').val();

    if (section === 'Clear') {
        return;
    }
    else if (section !== 'Load') {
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
    argument.push('');//SectionQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Sections.asmx/iCnt_Sections_Sp_Qry";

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

    jQuery('#optgroupSectionOptions').remove();
    let sectionoption = '<optgroup id="optgroupSectionOptions" label="Section List">\n';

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

function getSectionQID(argu) {
    jQuery('#labelSectionQID').text(argu);
    if (argu === "Clear") jQuery('#labelSectionQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelSectionQID').text('Please Select SectionQID');
}

//SectorQID
function selectSectorCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let sector = jQuery('#SelectSector').val();

    if (sector === 'Clear') {
        return;
    }
    else if (sector !== 'Load') {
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
    argument.push('');//SectorQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Sectors.asmx/iCnt_Sectors_Sp_Qry";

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

    jQuery('#optgroupSectorOptions').remove();
    let sectoroption = '<optgroup id="optgroupSectorOptions" label="Sector List">\n';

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

function getSectorQID(argu) {
    jQuery('#labelSectorQID').text(argu);
    if (argu === "Clear") jQuery('#labelSectorQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelSectorQID').text('Please Select SectorQID');
}

//DivisionQID
function selectDivisionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let division = jQuery('#SelectDivision').val();

    if (division === 'Clear') {
        return;
    }
    else if (division !== 'Load') {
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
    argument.push('');//DivisionQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Divisions.asmx/iCnt_Divisions_Sp_Qry";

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

    jQuery('#optgroupDivisionOptions').remove();
    let divisionoption = '<optgroup id="optgroupDivisionOptions" label="Division List">\n';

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

function getDivisionQID(argu) {
    jQuery('#labelDivisionQID').text(argu);
    if (argu === "Clear") jQuery('#labelDivisionQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelDivisionQID').text('Please Select DivisionQID');
}

//CategoryQID
function selectCategoryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let category = jQuery('#SelectCategory').val();

    if (category === 'Clear') {
        return;
    }
    else if (category !== 'Load') {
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
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By CategoryName ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Categories.asmx/iCnt_Categories_Sp_Qry";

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

    jQuery('#optgroupCategoryOptions').remove();
    let categoryoption = '<optgroup id="optgroupCategoryOptions" label="Category List">\n';

    if (rows.iData.length === 0) {
        categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CategoryName = row["CategoryName"];
        categoryoption += '<option value="' + iQID + '">' + CategoryName + '</option>\n';
    }
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
}

function getCategoryQID(argu) {
    jQuery('#labelCategoryQID').text(argu);
    if (argu === "Clear") jQuery('#labelCategoryQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelCategoryQID').text('Please Select CategoryQID');
}

//ClassQID
function selectClassCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let classification = jQuery('#SelectClass').val();

    if (classification === 'Clear') {
        return;
    }
    else if (classification !== 'Load') {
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
    argument.push('');//ClassQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By ClassName ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Classifications.asmx/iCnt_Classifications_Sp_Qry";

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

    jQuery('#optgroupClassOptions').remove();
    let classificationoption = '<optgroup id="optgroupClassOptions" label="Classification List">\n';

    if (rows.iData.length === 0) {
        classificationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ClassName = row["ClassName"];
        classificationoption += '<option value="' + iQID + '">' + ClassName + '</option>\n';
    }
    classificationoption += '</optgroup>';
    jQuery('#SelectClass').append(classificationoption);
}

function getClassQID(argu) {
    jQuery('#labelClassQID').text(argu);
    if (argu === "Clear") jQuery('#labelClassQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelClassQID').text('Please Select ClassQID');
}

// Location Tab select Commands

//ZoneQID
function selectZonesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let zone = jQuery('#selectZones').val();

    if (zone === 'Clear') {
        return;
    }
    else if (zone !== 'Load') {
        //alert(zone);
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
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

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
                initZonesCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectZones", "after");
            }
        });


}

function initZonesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectZones", "after");
        return;
    }

    jQuery('#optgroupZoneOptions').remove();
    let zoneoption = '<optgroup id="optgroupZoneOptions" label="Zones List">\n';

    if (rows.iData.length === 0) {
        zoneoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ZoneName = row["Name"];
        let Information = row["Information"];
        let SpatialAddress = row["SpatialAddress"];
        let ZoneQID = row["ZoneQID"];
        let iLevel = row["iLevel"];
        let iSub = row["iSub"];
        let iPath = row["iPath"];
        zoneoption += '<option value="' + iQID + '">' + ZoneName + '</option>\n';
    }
    zoneoption += '</optgroup>';
    jQuery('#selectZones').append(zoneoption);
}

function getZoneQID(argu) {
    jQuery('#labelZoneQID').text(argu);
    if (argu === "Clear") jQuery('#labelZoneQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelZoneQID').text('Please Select ZoneQID');
}

//NationalityQID
function selectNationalityCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let nationality = jQuery('#SelectNationality').val();

    if (nationality === 'Clear') {
        return;
    }
    else if (nationality !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Nationalities.asmx/iCnt_Nationalities_Sp_Qry";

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
                initNationalityCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectNationality", "after");
            }
        });


}

function initNationalityCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectNationality", "after");
        return;
    }

    jQuery('#optgroupNationalityOptions').remove();
    let nationalityoption = '<optgroup id="optgroupNationalityOptions" label="Nationality List">\n';

    if (rows.iData.length === 0) {
        nationalityoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let NationalityName = row["Name"];
        nationalityoption += '<option value="' + iQID + '">' + NationalityName + '</option>\n';
    }
    nationalityoption += '</optgroup>';
    jQuery('#SelectNationality').append(nationalityoption);
}

function getNationalityQID(argu) {
    jQuery('#labelNationalityQID').text(argu);
    if (argu === "Clear") jQuery('#labelNationalityQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelNationalityQID').text('Please Select NationalityQID');
}

//SecondNationalityQID
function selectSecondNationalityCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let nationality = jQuery('#SelectSecondNationality').val();

    if (nationality === 'Clear') {
        return;
    }
    else if (nationality !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Nationalities.asmx/iCnt_Nationalities_Sp_Qry";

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
                initSecondNationalityCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSecondNationality", "after");
            }
        });


}

function initSecondNationalityCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSecondNationality", "after");
        return;
    }

    jQuery('#optgroupSecondNationalityOptions').remove();
    let nationalityoption = '<optgroup id="optgroupSecondNationalityOptions" label="Nationality List">\n';

    if (rows.iData.length === 0) {
        nationalityoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let NationalityName = row["Name"];
        nationalityoption += '<option value="' + iQID + '">' + NationalityName + '</option>\n';
    }
    nationalityoption += '</optgroup>';
    jQuery('#SelectSecondNationality').append(nationalityoption);
}

function getSecondNationalityQID(argu) {
    jQuery('#labelSecondNationalityQID').text(argu);
    if (argu === "Clear") jQuery('#labelSecondNationalityQID').text('This Field Is Empty');
    if (argu === "Load") jQuery('#labelSecondNationalityQID').text('Please Select SecondNationalityQID');
}