//VendorQID
function selectVendorCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let vendor = jQuery('#SelectVendor').val();

    if (vendor !== 'Load') {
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
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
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
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_VendorsQry";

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
                initVendorCommands(response.d);
                $("#loadVendor").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectVendor", "after");
            }
        });


}

function initVendorCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupvendoroptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectVendor", "after");
        return;
    }
    jQuery('#optgroupvendoroptions').remove();
    let vendoroption = '<optgroup id="optgroupvendoroptions" label="Vendor List">\n';

    if (rows.iData.length === 0) {
        vendoroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ConactName = row["Name"];
        vendoroption += '<option value="' + iQID + '">' + ConactName + '</option>\n';
        $('#inputhiddenContactName').val(ConactName);

    }
    vendoroption += '</optgroup>';
    jQuery('#SelectVendor').append(vendoroption);
}

function initVendorQID(argu) {
    jQuery('#labelVendorQID').text(argu);
    if (argu === "") jQuery('#labelVendorQID').text('Please Select VendorQID');
    if (argu === "Load") {
        jQuery('#labelVendorQID').text('Please Select VendorQID');
        $("#loadVendor").removeClass(["d-none"]);
    }
}

//RootQID
function selectRootCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let root = jQuery('#SelectRoot').val();

    if (root !== 'Load') {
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
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initRootCommands(response.d);
                jQuery('#loadRoot').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectRoot", "after");
            }
        });


}

function initRootCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouprootoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectRoot", "after");
        return;
    }

    let rootoption = '<optgroup id="optgrouprootoptions" label="Root List">\n';

    if (rows.iData.length === 0) {
        rootoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ProductName = row["Name"];
        rootoption += '<option value="' + iQID + '">' + ProductName + '</option>\n';
    }
    rootoption += '</optgroup>';
    jQuery('#SelectRoot').append(rootoption);
}

function getRootQID(argu) {
    jQuery('#labelRootQID').text(argu);

    if (argu === "") jQuery('#labelRootQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelRootQID').text('Please Select RootQID');
        $("#loadRoot").removeClass(["d-none"]);
    }
}

//ExtensionQID
function selectExtensionCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Extension = jQuery('#SelectExtension').val();

    if (Extension !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
                initExtensionCommands(response.d);
                jQuery('#loadExtension').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectExtension", "after");
            }
        });


}

function initExtensionCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupExtensionoptions").remove();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectExtension", "after");
        return;
    }

    let Extensionoption = '<optgroup id="optgroupExtensionoptions" label="Extension List">\n';

    if (rows.iData.length === 0) {
        Extensionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ExtensionDescription = row["Name"];
        Extensionoption += '<option value="' + iQID + '">' + ExtensionDescription + '</option>\n';
    }
    Extensionoption += '</optgroup>';
    jQuery('#SelectExtension').append(Extensionoption);
}

function getExtensionQID(argu) {
    jQuery('#labelExtensionQID').text(argu);
    if (argu === "") jQuery('#labelExtensionQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelExtensionQID').text('Please Select ExtensionQID');
        $("#loadExtension").removeClass(["d-none"]);
    }
}

//ClassQID
function selectClassCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let ProductClass = jQuery('#SelectClass').val();

    if (ProductClass !== 'Load') {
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
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Classes.asmx/iWrm_Product_Classes_Sp_Qry";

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

    $("#optgroupClassoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClass", "after");
        return;
    }

    let Classoption = '<optgroup id="optgroupClassoptions" label="CLass List">\n';

    if (rows.iData.length === 0) {
        Classoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ClassDescription = row["Description"];
        Classoption += '<option value="' + iQID + '">' + ClassDescription + '</option>\n';
    }
    Classoption += '</optgroup>';
    jQuery('#SelectClass').append(Classoption);
}

function getClassQID(argu) {
    jQuery('#labelClassQID').text(argu);
    if (argu === "") jQuery('#labelClassQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelClassQID').text('Please Select ClassQID');
        $("#loadClass").removeClass(["d-none"]);
    }
}

//TypeQID
function selectTypeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let ProductType = jQuery('#SelectType').val();

    if (ProductType !== 'Load') {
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
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Types.asmx/iWrm_Product_Types_Sp_Qry";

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
                initTypeCommands(response.d);
                jQuery('#loadType').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "after");
            }
        });


}

function initTypeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupTypeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }

    let Typeoption = '<optgroup id="optgroupTypeoptions" label="Type List">\n';

    if (rows.iData.length === 0) {
        Typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let TypeDescription = row["Description"];
        Typeoption += '<option value="' + iQID + '">' + TypeDescription + '</option>\n';
    }
    Typeoption += '</optgroup>';
    jQuery('#SelectType').append(Typeoption);
}

function getTypeQID(argu) {
    jQuery('#labelTypeQID').text(argu);
    if (argu === "") jQuery('#labelTypeQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelTypeQID').text('Please Select TypeQID');
        $("#loadType").removeClass(["d-none"]);
    }
}

//PackageQID
function selectPackageCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Package = jQuery('#SelectPackage').val();

    if (Package !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Packages.asmx/iWrm_Packages_Sp_Qry";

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
                initPackageCommands(response.d);
                jQuery('#loadPackage').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPackage", "after");
            }
        });


}

function initPackageCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupPackageoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPackage", "after");
        return;
    }

    let Packageoption = '<optgroup id="optgroupPackageoptions" label="Package List">\n';

    if (rows.iData.length === 0) {
        Packageoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PackageName = row["Name"];
        Packageoption += '<option value="' + iQID + '">' + PackageName + '</option>\n';
    }
    Packageoption += '</optgroup>';
    jQuery('#SelectPackage').append(Packageoption);
}

function getPackageQID(argu) {
    jQuery('#labelPackageQID').text(argu);
    if (argu === "") jQuery('#labelPackageQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelPackageQID').text('Please Select PackageQID');
        $("#loadPackage").removeClass(["d-none"]);
    }
}

//SeasonQID
function selectSeasonCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Season = jQuery('#SelectSeason').val();

    if (Season !== 'Load') {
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
    argument.push('');//SeasonQID
    argument.push('');//SeasonQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Qry";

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
                initSeasonCommands(response.d);
                jQuery('#loadSeason').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSeason", "after");
            }
        });


}

function initSeasonCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupSeasonoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSeason", "after");
        return;
    }

    let Seasonoption = '<optgroup id="optgroupSeasonoptions" label="Season List">\n';

    if (rows.iData.length === 0) {
        Seasonoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let SeasonDescription = row["Description"];
        Seasonoption += '<option value="' + iQID + '">' + SeasonDescription + '</option>\n';
    }
    Seasonoption += '</optgroup>';
    jQuery('#SelectSeason').append(Seasonoption);
}

function getSeasonQID(argu) {
    jQuery('#labelSeasonQID').text(argu);
    if (argu === "") jQuery('#labelSeasonQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelSeasonQID').text('Please Select SeasonQID');
        $("#loadSeason").removeClass(["d-none"]);
    }
}

//UomQID
function selectUomCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Uom = jQuery('#SelectUom').val();

    if (Uom !== 'Load') {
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
    //argument.push('');//UomQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    //argument.push('Order By [UomQID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Units_Of_Measure.asmx/iWrm_Units_Of_Measure_Sp_Qry";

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
                initUomCommands(response.d);
                jQuery('#loadUom').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectUom", "after");
            }
        });


}

function initUomCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupUOMoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectUom", "after");
        return;
    }

    let UOMoption = '<optgroup id="optgroupUOMoptions" label="Season List">\n';

    if (rows.iData.length === 0) {
        UOMoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let UOMName = row["Name"];
        UOMoption += '<option value="' + iQID + '">' + UOMName + '</option>\n';
    }
    UOMoption += '</optgroup>';
    jQuery('#SelectUom').append(UOMoption);
}

function getUomQID(argu) {
    jQuery('#labelUomQID').text(argu);
    if (argu === "") jQuery('#labelUomQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelUomQID').text('Please Select UomQID');
        $("#loadUom").removeClass(["d-none"]);
    }
}

//FamilyQID
function selectFamilyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Uom = jQuery('#SelectFamily').val();

    if (Uom !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Families.asmx/iWrm_Product_Families_Sp_Qry";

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
                initFamilyCommands(response.d);
                jQuery('#loadFamily').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectFamily", "after");
            }
        });


}

function initFamilyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupfamilyoptions").remove();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectFamily", "after");
        return;
    }

    let familyoption = '<optgroup id="optgroupfamilyoptions" label="Family List">\n';

    if (rows.iData.length === 0) {
        familyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let optionname = row["Name"];
        familyoption += '<option value="' + iQID + '">' + optionname + '</option>\n';
    }
    familyoption += '</optgroup>';
    jQuery('#SelectFamily').append(familyoption);
}

function getFamilyQID(argu) {
    jQuery('#labelFamilyQID').text(argu);
    if (argu === "") jQuery('#labelFamilyQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelFamilyQID').text('Please Select FamilyQID');
        $("#loadFamily").removeClass(["d-none"]);
    }
}

//OriginQID
function selectOriginCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Origin = jQuery('#SelectOrigin').val();

    if (Origin !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Countries.asmx/iBas_Countries_Sp_Qry";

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
                initOriginCommands(response.d);
                jQuery('#loadOrigin').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectOrigin", "after");
            }
        });


}

function initOriginCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouporiginoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectOrigin", "after");
        return;
    }

    let originoption = '<optgroup id="optgrouporiginoptions" label="Origin List">\n';

    if (rows.iData.length === 0) {
        originoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let OriginName = row["Name"];
        originoption += '<option value="' + iQID + '">' + OriginName + '</option>\n';
    }
    originoption += '</optgroup>';
    jQuery('#SelectOrigin').append(originoption);
}

function getOriginQID(argu) {
    jQuery('#labelOriginQID').text(argu);
    if (argu === "") jQuery('#labelOriginQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelOriginQID').text('Please Select OriginQID');
        $("#loadOrigin").removeClass(["d-none"]);
    }
}

//CategoryQID
function selectCategoryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Category = jQuery('#SelectCategory').val();

    if (Category !== 'Load') {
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
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Categories.asmx/iWrm_Product_Categories_Sp_Qry";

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

    $("#optgroupcategoryoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCategory", "after");
        return;
    }

    let categoryoption = '<optgroup id="optgroupcategoryoptions" label="Category List">\n';

    if (rows.iData.length === 0) {
        categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CategoryDescription = row["Description"];
        categoryoption += '<option value="' + iQID + '">' + CategoryDescription + '</option>\n';
    }
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
}

function getCategoryQID(argu) {
    jQuery('#labelCategoryQID').text(argu);
    if (argu === "") jQuery('#labelCategoryQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelCategoryQID').text('Please Select CategoryQID');
        $("#loadCategory").removeClass(["d-none"]);
    }
}

//DegreeQID
function selectDegreeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Degree = jQuery('#SelectDegree').val();

    if (Degree !== 'Load') {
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
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Degrees.asmx/iWrm_Product_Degrees_Sp_Qry";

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
                initDegreeCommands(response.d);
                jQuery('#loadDegree').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDegree", "after");
            }
        });


}

function initDegreeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupdegreeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDegree", "after");
        return;
    }

    let degreeoption = '<optgroup id="optgroupdegreeoptions" label="Degree List">\n';

    if (rows.iData.length === 0) {
        degreeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let DegreeDescription = row["Description"];
        degreeoption += '<option value="' + iQID + '">' + DegreeDescription + '</option>\n';
    }
    degreeoption += '</optgroup>';
    jQuery('#SelectDegree').append(degreeoption);
}

function getDegreeQID(argu) {
    jQuery('#labelDegreeQID').text(argu);
    if (argu === "") jQuery('#labelDegreeQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelDegreeQID').text('Please Select DegreeQID');
        $("#loadDegree").removeClass(["d-none"]);
    }
}

//MaterialQID
function selectMaterialCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let material = jQuery('#SelectMaterial').val();

    if (material !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Materials.asmx/iWrm_Product_Materials_Sp_Qry";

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
                initMaterialCommands(response.d);
                jQuery('#loadMaterial').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectMaterial", "after");
            }
        });


}

function initMaterialCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupmaterialoptions").remove();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectMaterial", "after");
        return;
    }

    let materialoption = '<optgroup id="optgroupmaterialoptions" label="Material List">\n';

    if (rows.iData.length === 0) {
        materialoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let MaterialName = row["Name"];
        materialoption += '<option value="' + iQID + '">' + MaterialName + '</option>\n';
    }
    materialoption += '</optgroup>';
    jQuery('#SelectMaterial').append(materialoption);
}

function getMaterialQID(argu) {
    jQuery('#labelMaterialQID').text(argu);
    if (argu === "") jQuery('#labelMaterialQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelMaterialQID').text('Please Select MaterialQID');
        $("#loadMaterial").removeClass(["d-none"]);
    }
}

//BrandQID
function selectBrandCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let brand = jQuery('#SelectBrand').val();

    if (brand !== 'Load') {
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
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Qry";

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
                initBrandCommands(response.d);
                jQuery('#loadBrand').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBrand", "after");
            }
        });


}

function initBrandCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupbrandoptions").remove();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBrand", "after");
        return;
    }

    let brandoption = '<optgroup id="optgroupbrandoptions" label="Brand List">\n';

    if (rows.iData.length === 0) {
        brandoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let BrandoptionName = row["Name"];
        brandoption += '<option value="' + iQID + '">' + BrandoptionName + '</option>\n';
    }
    brandoption += '</optgroup>';
    jQuery('#SelectBrand').append(brandoption);
}

function getBrandQID(argu) {
    jQuery('#labelBrandQID').text(argu);
    if (argu === "") jQuery('#labelBrandQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelBrandQID').text('Please Select BrandQID');
        $("#loadBrand").removeClass(["d-none"]);
    }
}

//TaxQID
function selectTaxCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let tax = jQuery('#SelectTax').val();

    if (tax !== 'Load') {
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
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Tax/Taxes.asmx/iTax_Taxes_Sp_Qry";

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
                initTaxCommands(response.d);
                jQuery('#loadTax').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectTax", "after");
            }
        });


}

function initTaxCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouptaxoptions").remove();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectTax", "after");
        return;
    }

    let taxoption = '<optgroup id="optgrouptaxoptions" label="Tax List">\n';

    if (rows.iData.length === 0) {
        taxoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let TaxDescription = row["Description"];
        taxoption += '<option value="' + iQID + '">' + TaxDescription + '</option>\n';
    }
    taxoption += '</optgroup>';
    jQuery('#SelectTax').append(taxoption);
}

function getTaxQID(argu) {
    jQuery('#labelTaxQID').text(argu);
    if (argu === "") jQuery('#labelTaxQID').text('This Field Is Empty');
    if (argu === "Load") {
        jQuery('#labelTaxQID').text('Please Select TaxQID');
        $("#loadTax").removeClass(["d-none"]);
    }
}