using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for Products
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Products : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Products()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? RootQID = null;
            if (Data[1].Length != 0)
                RootQID = new Guid(Data[1]);

            System.Guid? ExtensionQID = null;
            if (Data[2].Length != 0)
                ExtensionQID = new Guid(Data[2]);

            System.Guid? TypeQID = null;
            if (Data[3].Length != 0)
                TypeQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? ClassQID = null;
            if (Data[5].Length != 0)
                ClassQID = new Guid(Data[5]);

            System.Guid? SeasonQID = null;
            if (Data[6].Length != 0)
                SeasonQID = new Guid(Data[6]);

            System.Guid? FamilyQID = null;
            if (Data[7].Length != 0)
                FamilyQID = new Guid(Data[7]);

            System.Guid? BrandQID = null;
            if (Data[8].Length != 0)
                BrandQID = new Guid(Data[8]);

            System.Guid? MaterialQID = null;
            if (Data[9].Length != 0)
                MaterialQID = new Guid(Data[9]);

            System.Guid? DegreeQID = null;
            if (Data[10].Length != 0)
                DegreeQID = new Guid(Data[10]);

            System.Guid? VendorQID = null;
            if (Data[11].Length != 0)
                VendorQID = new Guid(Data[11]);

            System.Guid? OriginQID = null;
            if (Data[16].Length != 0)
                OriginQID = new Guid(Data[16]);

            System.Guid? UomQID = null;
            if (Data[12].Length != 0)
                UomQID = new Guid(Data[12]);

            System.Guid? PackageQID = null;
            if (Data[13].Length != 0)
                PackageQID = new Guid(Data[13]);

            System.Guid? TaxQID = null;
            if (Data[14].Length != 0)
                TaxQID = new Guid(Data[14]);

            System.Guid? iAccountQID = null;
            if (Data[15].Length != 0)
                iAccountQID = new Guid(Data[15]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = products.GetOrigin(iQID,
                                               RootQID,
                                               ExtensionQID,
                                               TypeQID,
                                               CategoryQID,
                                               ClassQID,
                                               SeasonQID,
                                               FamilyQID,
                                               BrandQID,
                                               MaterialQID,
                                               DegreeQID,
                                               VendorQID,
                                               OriginQID,
                                               UomQID,
                                               PackageQID,
                                               TaxQID,
                                               iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? RootQID = null;
            if (Data[1].Length != 0)
                RootQID = new Guid(Data[1]);

            System.Guid? ExtensionQID = null;
            if (Data[2].Length != 0)
                ExtensionQID = new Guid(Data[2]);

            System.Guid? TypeQID = null;
            if (Data[3].Length != 0)
                TypeQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? ClassQID = null;
            if (Data[5].Length != 0)
                ClassQID = new Guid(Data[5]);

            System.Guid? SeasonQID = null;
            if (Data[6].Length != 0)
                SeasonQID = new Guid(Data[6]);

            System.Guid? FamilyQID = null;
            if (Data[7].Length != 0)
                FamilyQID = new Guid(Data[7]);

            System.Guid? BrandQID = null;
            if (Data[8].Length != 0)
                BrandQID = new Guid(Data[8]);

            System.Guid? MaterialQID = null;
            if (Data[9].Length != 0)
                MaterialQID = new Guid(Data[9]);

            System.Guid? DegreeQID = null;
            if (Data[10].Length != 0)
                DegreeQID = new Guid(Data[10]);

            System.Guid? VendorQID = null;
            if (Data[11].Length != 0)
                VendorQID = new Guid(Data[11]);

            System.Guid? OriginQID = null;
            if (Data[16].Length != 0)
                OriginQID = new Guid(Data[16]);

            System.Guid? UomQID = null;
            if (Data[12].Length != 0)
                UomQID = new Guid(Data[12]);

            System.Guid? PackageQID = null;
            if (Data[13].Length != 0)
                PackageQID = new Guid(Data[13]);

            System.Guid? TaxQID = null;
            if (Data[14].Length != 0)
                TaxQID = new Guid(Data[14]);

            System.Guid? iAccountQID = null;
            if (Data[15].Length != 0)
                iAccountQID = new Guid(Data[15]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                products.GetView(iQID,
                                               RootQID,
                                               ExtensionQID,
                                               TypeQID,
                                               CategoryQID,
                                               ClassQID,
                                               SeasonQID,
                                               FamilyQID,
                                               BrandQID,
                                               MaterialQID,
                                               DegreeQID,
                                               VendorQID,
                                               OriginQID,
                                               UomQID,
                                               PackageQID,
                                               TaxQID,
                                               iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Products_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? RootQID = null;
            if (Data[1].Length != 0)
                RootQID = new Guid(Data[1]);

            System.Guid? ExtensionQID = null;
            if (Data[2].Length != 0)
                ExtensionQID = new Guid(Data[2]);

            System.Guid? TypeQID = null;
            if (Data[3].Length != 0)
                TypeQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? ClassQID = null;
            if (Data[5].Length != 0)
                ClassQID = new Guid(Data[5]);

            System.Guid? SeasonQID = null;
            if (Data[6].Length != 0)
                SeasonQID = new Guid(Data[6]);

            System.Guid? FamilyQID = null;
            if (Data[7].Length != 0)
                FamilyQID = new Guid(Data[7]);

            System.Guid? BrandQID = null;
            if (Data[8].Length != 0)
                BrandQID = new Guid(Data[8]);

            System.Guid? MaterialQID = null;
            if (Data[9].Length != 0)
                MaterialQID = new Guid(Data[9]);

            System.Guid? DegreeQID = null;
            if (Data[10].Length != 0)
                DegreeQID = new Guid(Data[10]);

            System.Guid? VendorQID = null;
            if (Data[11].Length != 0)
                VendorQID = new Guid(Data[11]);

            System.Guid? OriginQID = null;
            if (Data[12].Length != 0)
                OriginQID = new Guid(Data[12]);

            System.Guid? UomQID = null;
            if (Data[13].Length != 0)
                UomQID = new Guid(Data[13]);

            System.Guid? PackageQID = null;
            if (Data[14].Length != 0)
                PackageQID = new Guid(Data[14]);

            System.Guid? TaxQID = null;
            if (Data[15].Length != 0)
                TaxQID = new Guid(Data[15]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[16].Length != 0)
                Top = Data[16];

            System.String Where = null;
            if (Data[17].Length != 0)
                Where = Data[17];


            System.String Keyword = null;
            if (Data[18].Length != 0)
                Keyword = Data[18];


            System.String Order = null;
            if (Data[19].Length != 0)
                Order = Data[19];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Products transaction_Products = new iCore.Wrm.iWrm_Products(Hallmark);


            #region Products
            try
            {
                #region iWrm_Products_Sp_Qry  
                transaction_Products.iWrm_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    RootQID,
                                                    ExtensionQID,
                                                    TypeQID,
                                                    CategoryQID,
                                                    ClassQID,
                                                    SeasonQID,
                                                    FamilyQID,
                                                    BrandQID,
                                                    MaterialQID,
                                                    DegreeQID,
                                                    VendorQID,
                                                    OriginQID,
                                                    UomQID,
                                                    PackageQID,
                                                    TaxQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Products_Fn_Count  
                TotalRecordsNo = transaction_Products.iWrm_Products_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                transaction_Products.iWrm_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     RootQID,
                                     ExtensionQID,
                                     TypeQID,
                                     CategoryQID,
                                     ClassQID,
                                     SeasonQID,
                                     FamilyQID,
                                     BrandQID,
                                     MaterialQID,
                                     DegreeQID,
                                     VendorQID,
                                     OriginQID,
                                     UomQID,
                                     PackageQID,
                                     TaxQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

           List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);
                try { 

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Products]", iQID, null, null, null, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);
                }
                catch(Exception e)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                    return result;
                }
            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Products_Sp_Qry_Search(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.String BarCode = null;
            if (Data[1].Length != 0)
                BarCode = Data[1];

            System.Boolean? IsAllowed = null;
            if (Data[2].Length != 0)
                IsAllowed = Convert.ToBoolean(Data[2]);

            System.Guid? ProductQID = null;
            System.Guid? BatchQID = null;
            System.Int32? BatchSID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[3].Length != 0)
                Top = Data[3];

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];


            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];


            System.String Order = null;
            if (Data[6].Length != 0)
                Order = Data[6];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Products_BarCode_V_Test transaction_Products = new iCore.Wrm.iWrm_Products_BarCode_V_Test(Hallmark);

            #region Products
            try
            {
                #region iWrm_Products_Sp_Qry  
                transaction_Products.iWrm_Products_Sp_Qry_Search(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseQID,
                                                    BarCode,
                                                    ref ProductQID,
                                                    ref BatchQID,
                                                    ref BatchSID,
                                                    IsAllowed,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_Products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Products.Columns)
                {
                    if (!Accept_barcode(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "BatchExpiredDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Products_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iUID = Data[1];

            System.Int32? ID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ID = Convert.ToInt32(Data[2]);

            System.Guid? RootQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                RootQID = new Guid(Data[3]);

            System.String Name = null;
            if (Data[4] != null && Data[4].Length != 0)
                Name = Data[4];

            System.String Description = null;
            if (Data[5] != null && Data[5].Length != 0)
                Description = Data[5];

            System.String ImageUrl = null;
            if (Data[6] != null && Data[6].Length != 0)
                ImageUrl = Data[6];

            System.Guid? ExtensionQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Boolean? HasOriginNumber = null;
            if (Data[8] != null && Data[8].Length != 0)
                HasOriginNumber = Convert.ToBoolean(Data[8]);

            System.String OriginNumberRegEx = null;
            if (Data[9] != null && Data[9].Length != 0)
                OriginNumberRegEx = Data[9];

            System.Boolean? HasBatch = null;
            if (Data[10] != null && Data[10].Length != 0)
                HasBatch = Convert.ToBoolean(Data[10]);

            System.Guid? TypeQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                TypeQID = new Guid(Data[11]);


            System.Guid? CategoryQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? ClassQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                ClassQID = new Guid(Data[13]);

            System.Guid? SeasonQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                SeasonQID = new Guid(Data[14]);

            System.Guid? FamilyQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                FamilyQID = new Guid(Data[15]);

            System.Guid? BrandQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                BrandQID = new Guid(Data[16]);

            System.Guid? MaterialQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                MaterialQID = new Guid(Data[17]);

            System.Guid? DegreeQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                DegreeQID = new Guid(Data[18]);

            System.Guid? VendorQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                VendorQID = new Guid(Data[19]);

            System.Guid? OriginQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                OriginQID = new Guid(Data[20]);

            System.Guid? UomQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                UomQID = new Guid(Data[21]);

            System.Guid? PackageQID = null;
            if (Data[22] != null && Data[22].Length != 0)
                PackageQID = new Guid(Data[22]);

            System.Byte? ProdDecimal = null;
            if (Data[23] != null && Data[23].Length != 0)
                ProdDecimal = Convert.ToByte(Data[23]);

            System.Byte? NumberOfValues = null;
            if (Data[24] != null && Data[24].Length != 0)
                NumberOfValues = Convert.ToByte(Data[24]);

            System.Decimal? Value1 = null;
            if (Data[25] != null && Data[25].Length != 0)
                Value1 = Convert.ToDecimal(Data[25]);

            System.Decimal? Value2 = null;
            if (Data[26] != null && Data[26].Length != 0)
                Value2 = Convert.ToDecimal(Data[26]);

            System.Decimal? Value3 = null;
            if (Data[27] != null && Data[27].Length != 0)
                Value3 = Convert.ToDecimal(Data[27]);

            System.Guid? TaxQID = null;
            if (Data[28] != null && Data[28].Length != 0)
                TaxQID = new Guid(Data[28]);

            System.Boolean? IsTaxFree = null;
            if (Data[29] != null && Data[29].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[29]);

            System.Decimal? MaxQuantity = null;
            if (Data[30] != null && Data[30].Length != 0)
                MaxQuantity = Convert.ToDecimal(Data[30]);

            System.Decimal? MinQuantity = null;
            if (Data[31] != null && Data[31].Length != 0)
                MinQuantity = Convert.ToDecimal(Data[31]);

            System.Int16? GenerateDayCount = null;
            if (Data[32] != null && Data[32].Length != 0)
                GenerateDayCount = Convert.ToInt16(Data[32]);

            System.Boolean? IsBatch = null;
            if (Data[33] != null && Data[33].Length != 0)
                IsBatch = Convert.ToBoolean(Data[33]);

            System.Boolean? IsExpired = null;
            if (Data[34] != null && Data[34].Length != 0)
                IsExpired = Convert.ToBoolean(Data[34]);

            System.Int16? LifeTimeDatepart = null;
            if (Data[35] != null && Data[35].Length != 0)
                LifeTimeDatepart = Convert.ToInt16(Data[35]);

            System.Int16? LifeTime = null;
            if (Data[36] != null && Data[36].Length != 0)
                LifeTime = Convert.ToInt16(Data[36]);

            System.Boolean? IsStoped = null;
            if (Data[37] != null && Data[37].Length != 0)
                IsStoped = Convert.ToBoolean(Data[37]);

            System.Boolean? IsAllowed = null;
            if (Data[38] != null && Data[38].Length != 0)
                IsAllowed = Convert.ToBoolean(Data[38]);

            System.Boolean? IsTracked = null;
            if (Data[39] != null && Data[39].Length != 0)
                IsTracked = Convert.ToBoolean(Data[39]);

            System.Boolean? IsKit = null;
            if (Data[40] != null && Data[40].Length != 0)
                IsKit = Convert.ToBoolean(Data[40]);

            System.String FullDescription = null;
            if (Data[41] != null && Data[41].Length != 0)
                FullDescription = Data[41];

            System.String Keywords = null;
            if (Data[42] != null && Data[42].Length != 0)
                Keywords = Data[42];

            System.String MetaDescription = null;
            if (Data[43] != null && Data[43].Length != 0)
                MetaDescription = Data[43];

            System.String MetaTitle = null;
            if (Data[44] != null && Data[44].Length != 0)
                MetaTitle = Data[44];

            System.String MetaTags = null;
            if (Data[45] != null && Data[45].Length != 0)
                MetaTags = Data[45];


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Products";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);


            try
            {
                #region iWrm_Products_Sp_Ins
                products.iWrm_Products_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   iUID,
                   ID,
                   RootQID,
                   Name,
                   Description,
                   ImageUrl,
                   ExtensionQID,
                   HasOriginNumber,
                   OriginNumberRegEx,
                   HasBatch,
                   TypeQID,
                   CategoryQID,
                   ClassQID,
                   SeasonQID,
                   FamilyQID,
                   BrandQID,
                   MaterialQID,
                   DegreeQID,
                   VendorQID,
                   OriginQID,
                   UomQID,
                   PackageQID,
                   ProdDecimal,
                   NumberOfValues,
                   Value1,
                   Value2,
                   Value3,
                   TaxQID,
                   IsTaxFree,
                   MaxQuantity,
                   MinQuantity,
                   GenerateDayCount,
                   IsBatch,
                   IsExpired,
                   LifeTimeDatepart,
                   LifeTime,
                   IsStoped,
                   IsAllowed,
                   IsTracked,
                   IsKit,
                   FullDescription,
                   Keywords,
                   MetaDescription,
                   MetaTitle,
                   MetaTags,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetProducts(iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Products_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.Int32? ID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ID = Convert.ToInt32(Data[3]);

            System.Guid? RootQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                RootQID = new Guid(Data[4]);

            System.String Name = null;
            if (Data[5] != null && Data[5].Length != 0)
                Name = Data[5];

            System.String Description = null;
            if (Data[6] != null && Data[6].Length != 0)
                Description = Data[6];

            System.String ImageUrl = null;
            if (Data[7] != null && Data[7].Length != 0)
                ImageUrl = Data[7];

            System.Guid? ExtensionQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                ExtensionQID = new Guid(Data[8]);

            System.Boolean? HasOriginNumber = null;
            if (Data[9] != null && Data[9].Length != 0)
                HasOriginNumber = Convert.ToBoolean(Data[9]);

            System.String OriginNumberRegEx = null;
            if (Data[10] != null && Data[10].Length != 0)
                OriginNumberRegEx = Data[10];

            System.Boolean? HasBatch = null;
            if (Data[11] != null && Data[11].Length != 0)
                HasBatch = Convert.ToBoolean(Data[11]);

            System.Guid? TypeQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                TypeQID = new Guid(Data[12]);

            System.Guid? CategoryQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                CategoryQID = new Guid(Data[13]);

            System.Guid? ClassQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                ClassQID = new Guid(Data[14]);

            System.Guid? SeasonQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                SeasonQID = new Guid(Data[15]);

            System.Guid? FamilyQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                FamilyQID = new Guid(Data[16]);

            System.Guid? BrandQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                BrandQID = new Guid(Data[17]);

            System.Guid? MaterialQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                MaterialQID = new Guid(Data[18]);

            System.Guid? DegreeQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                DegreeQID = new Guid(Data[19]);

            System.Guid? VendorQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                VendorQID = new Guid(Data[20]);

            System.Guid? OriginQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                OriginQID = new Guid(Data[21]);

            System.Guid? UomQID = null;
            if (Data[22] != null && Data[22].Length != 0)
                UomQID = new Guid(Data[22]);

            System.Guid? PackageQID = null;
            if (Data[23] != null && Data[23].Length != 0)
                PackageQID = new Guid(Data[23]);

            System.Byte? ProdDecimal = null;
            if (Data[24] != null && Data[24].Length != 0)
                ProdDecimal = Convert.ToByte(Data[24]);

            System.Byte? NumberOfValues = null;
            if (Data[25] != null && Data[25].Length != 0)
                NumberOfValues = Convert.ToByte(Data[25]);

            System.Decimal? Value1 = null;
            if (Data[26] != null && Data[26].Length != 0)
                Value1 = Convert.ToDecimal(Data[26]);

            System.Decimal? Value2 = null;
            if (Data[27] != null && Data[27].Length != 0)
                Value2 = Convert.ToDecimal(Data[27]);

            System.Decimal? Value3 = null;
            if (Data[28] != null && Data[28].Length != 0)
                Value3 = Convert.ToDecimal(Data[28]);

            System.Guid? TaxQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                TaxQID = new Guid(Data[29]);

            System.Boolean? IsTaxFree = null;
            if (Data[30] != null && Data[30].Length != 0)
                IsTaxFree = Convert.ToBoolean(Data[30]);

            System.Decimal? MaxQuantity = null;
            if (Data[31] != null && Data[31].Length != 0)
                MaxQuantity = Convert.ToDecimal(Data[31]);

            System.Decimal? MinQuantity = null;
            if (Data[32] != null && Data[32].Length != 0)
                MinQuantity = Convert.ToDecimal(Data[32]);

            System.Int16? GenerateDayCount = null;
            if (Data[33] != null && Data[33].Length != 0)
                GenerateDayCount = Convert.ToInt16(Data[33]);

            System.Boolean? IsBatch = null;
            if (Data[34] != null && Data[34].Length != 0)
                IsBatch = Convert.ToBoolean(Data[34]);

            System.Boolean? IsExpired = null;
            if (Data[35] != null && Data[35].Length != 0)
                IsExpired = Convert.ToBoolean(Data[35]);

            System.Int16? LifeTimeDatepart = null;
            if (Data[36] != null && Data[36].Length != 0)
                LifeTimeDatepart = Convert.ToInt16(Data[36]);

            System.Int16? LifeTime = null;
            if (Data[37] != null && Data[37].Length != 0)
                LifeTime = Convert.ToInt16(Data[37]);

            System.Boolean? IsStoped = null;
            if (Data[38] != null && Data[38].Length != 0)
                IsStoped = Convert.ToBoolean(Data[38]);

            System.Boolean? IsAllowed = null;
            if (Data[39] != null && Data[39].Length != 0)
                IsAllowed = Convert.ToBoolean(Data[39]);

            System.Boolean? IsTracked = null;
            if (Data[40] != null && Data[40].Length != 0)
                IsTracked = Convert.ToBoolean(Data[40]);

            System.Boolean? IsKit = null;
            if (Data[41] != null && Data[41].Length != 0)
                IsKit = Convert.ToBoolean(Data[41]);

            System.String FullDescription = null;
            if (Data[42] != null && Data[42].Length != 0)
                FullDescription = Data[42];

            System.String Keywords = null;
            if (Data[43] != null && Data[43].Length != 0)
                Keywords = Data[43];

            System.String MetaDescription = null;
            if (Data[44] != null && Data[44].Length != 0)
                MetaDescription = Data[44];

            System.String MetaTitle = null;
            if (Data[45] != null && Data[45].Length != 0)
                MetaTitle = Data[46];

            System.String MetaTags = null;
            if (Data[46] != null && Data[46].Length != 0)
                MetaTags = Data[46];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Products";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);


            try
            {
                #region iWrm_Products_Sp_Upd
                products.iWrm_Products_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   iUID,
                   ID,
                   RootQID,
                   Name,
                   Description,
                   ImageUrl,
                   ExtensionQID,
                   HasOriginNumber,
                   OriginNumberRegEx,
                   HasBatch,
                   TypeQID,
                   CategoryQID,
                   ClassQID,
                   SeasonQID,
                   FamilyQID,
                   BrandQID,
                   MaterialQID,
                   DegreeQID,
                   VendorQID,
                   OriginQID,
                   UomQID,
                   PackageQID,
                   ProdDecimal,
                   NumberOfValues,
                   Value1,
                   Value2,
                   Value3,
                   TaxQID,
                   IsTaxFree,
                   MaxQuantity,
                   MinQuantity,
                   GenerateDayCount,
                   IsBatch,
                   IsExpired,
                   LifeTimeDatepart,
                   LifeTime,
                   IsStoped,
                   IsAllowed,
                   IsTracked,
                   IsKit,
                   FullDescription,
                   Keywords,
                   MetaDescription,
                   MetaTitle,
                   MetaTags,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetProducts(iQID);
            result += "\n}";


            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Products_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);


            try
            {
                products.iWrm_Products_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);
            try
            {
                TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, iQID, "[iWrm].[Products]",null, null, null, null,
                                                                                  null,null, ref iMessage, ref iMessageText);

            }
            catch(Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }


        string GetProducts(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? RootQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? TypeQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? ClassQID = null;
            System.Guid? SeasonQID = null;
            System.Guid? FamilyQID = null;
            System.Guid? BrandQID = null;
            System.Guid? MaterialQID = null;
            System.Guid? DegreeQID = null;
            System.Guid? VendorQID = null;
            System.Guid? OriginQID = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? TaxQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Products products = new iCore.Wrm.iWrm_Products(Hallmark);
            #region GetProducts
            products.iWrm_Products_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    RootQID,
                                                    ExtensionQID,
                                                    TypeQID,
                                                    CategoryQID,
                                                    ClassQID,
                                                    SeasonQID,
                                                    FamilyQID,
                                                    BrandQID,
                                                    MaterialQID,
                                                    DegreeQID,
                                                    VendorQID,
                                                    OriginQID,
                                                    UomQID,
                                                    PackageQID,
                                                    TaxQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in products.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "ID": result = true; break;
                case "RootQID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "ImageUrl": result = true; break;
                case "ExtensionQID": result = true; break;
                case "HasOriginNumber": result = true; break;
                case "OriginNumberRegEx": result = true; break;
                case "HasBatch": result = true; break;
                case "TypeQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "ClassQID": result = true; break;
                case "SeasonQID": result = true; break;
                case "FamilyQID": result = true; break;
                case "BrandQID": result = true; break;
                case "MaterialQID": result = true; break;
                case "DegreeQID": result = true; break;
                case "VendorQID": result = true; break;
                case "OriginQID": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "Decimal": result = true; break;
                case "NumberOfValues": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TaxQID": result = true; break;
                case "IsTaxFree": result = true; break;
                case "MaxQuantity": result = true; break;
                case "MinQuantity": result = true; break;
                case "GenerateDayCount": result = true; break;
                case "IsBatch": result = true; break;
                case "IsExpired": result = true; break;
                case "LifeTimeDatepart": result = true; break;
                case "LifeTime": result = true; break;
                case "IsStoped": result = true; break;
                case "IsAllowed": result = true; break;
                case "IsTracked": result = true; break;
                case "IsKit": result = true; break;
                case "FullDescription": result = true; break;
                case "Keywords": result = true; break;
                case "MetaDescription": result = true; break;
                case "MetaTitle": result = true; break;
                case "MetaTags": result = true; break;
                case "iAccountQID": result = true; break;
                case "RootQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "TypeQID_Description": result = true; break;
                case "CategoryQID_Description": result = true; break;
                case "ClassQID_Description": result = true; break;
                case "SeasonQID_Name": result = true; break;
                case "FamilyQID_Name": result = true; break;
                case "BrandQID_Name": result = true; break;
                case "MaterialQID_Name": result = true; break;
                case "DegreeQID_Description": result = true; break;
                case "VendorQID_Name": result = true; break;
                case "OriginQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "TaxQID_Description": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;

                default: result = false; break;
            }
            return result;
        }
        bool Accept_barcode(string name)
        {
            bool result = false;
            switch (name)
            {
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "iUID": result = true; break;
                case "ID": result = true; break;
                case "Name": result = true; break;
                case "iLangProductName": result = true; break;
                case "ProdcutImageUrl": result = true; break;
                case "BarCodeImageUrl": result = true; break;
                case "iLangProductImageUrl": result = true; break;
                case "HasBatch": result = true; break;
                case "Decimal": result = true; break;
                case "IsExpired": result = true; break;
                case "LifeTimeDatepart": result = true; break;
                case "LifeTime": result = true; break;
                case "IsStoped": result = true; break;
                case "IsAllowed": result = true; break;
                case "UomQID": result = true; break;
                case "PackageQID": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "CopyID": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchiUID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "ExpireID": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "ValueQID_iEntryTime": result = true; break;
                case "iLangValueQID_iEntryTime": result = true; break;
                case "PackageQID_iEntryTime": result = true; break;
                case "iLangPackageQID_iEntryTime": result = true; break;
                case "UomQID_iEntryTime": result = true; break;
                case "iLangUomQID_iEntryTime": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "OnHand": result = true; break;
                case "ForecastOnHand": result = true; break;
                case "iAccountQID": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "BatP_ID": result = true; break;
                default: result = false; break;
            }
            return result;
        }


        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
