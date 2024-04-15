
//ProductQID
function selectProductCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let contact = jQuery('#SelectProduct').val();

    if (contact !== 'Load') {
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
    argument.push(''); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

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
                initProductCommands(response.d);
                jQuery('#loadProduct').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "after");
            }
        });


}

function initProductCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupproductoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "after");
        return;
    }

    let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        productoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#SelectProduct').append(productoption);
}

function getProductQID(argu) {
    jQuery('#labelProductQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelProductQID').text('Please Select ProductQID');
        jQuery('#loadProduct').removeClass('d-none');
    }
}



//it's table still hasn't been done

//StoreQID
function selectStoreCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Store = jQuery('#SelectStore').val();

    if (Store !== 'Load') {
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
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_StoresQry";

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
                initStoreCommands(response.d);
                jQuery('#loadStore').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectStore", "after");
            }
        });


}

function initStoreCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupstoresoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectStore", "after");
        return;
    }

    let storesoption = '<optgroup id="optgroupstoresoptions" label="Store List">\n';

    if (rows.iData.length === 0) {
        storesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let StoreName = row["Name"];
        storesoption += '<option value="' + iQID + '">' + StoreName + '</option>\n';
    }
    storesoption += '</optgroup>';
    jQuery('#SelectStore').append(storesoption);
}

function getStoreQID(argu) {
    jQuery('#labelStoreQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelStoreQID').text('Please Select StoreQID');
        jQuery('#loadStore').removeClass('d-none');
    }
    if (argu !== "Load") {
        $("#uniStoreQIDLbl").addClass(["d-none"]);
    }
   
    if (argu === jQuery('#SelectProduct').val()) {
        $("#uniStoreQIDLbl").removeClass(["d-none"]);
    }
    else
    {
        $("#uniStoreQIDLbl").addClass(["d-none"]);
    }

    
}



