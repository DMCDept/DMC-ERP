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
    /// Summary description for Balances_Local
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Balances_Local : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Balances_Local()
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
            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            if (Data[13].Length != 0)
                iAccountQID = new Guid(Data[13]);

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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = balances_Local.GetOrigin(YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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
            Js.MaxJsonLength = Int32.MaxValue;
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
            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            if (Data[13].Length != 0)
                iAccountQID = new Guid(Data[13]);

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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                        balances_Local.GetView(YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
                                                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + balances_Local.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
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
        public string iWrm_Balances_Local_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14].Length != 0)
                Where = Data[14];


            System.String Keyword = null;
            if (Data[15].Length != 0)
                Keyword = Data[15];


            System.String Order = null;
            if (Data[16].Length != 0)
                Order = Data[16];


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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);


            #region Balances_Local
            try
            {
                #region iWrm_Balances_Local_Sp_Qry  
                balances_Local.iWrm_Balances_Local_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName == "Decimal")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 3);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Balances_Local_Fn_Count  
                TotalRecordsNo = balances_Local.iWrm_Balances_Local_Fn_Count(null, null, null,null,null);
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
                #region iWrm_Balances_Local_Sp_Qry_Count  
                balances_Local.iWrm_Balances_Local_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     YearQID,
                                     PeriodQID,
                                     WarehouseQID,
                                     Method,
                                     SID,
                                     ProductQID,
                                     ExtensionQID,
                                     ValueQID,
                                     BatchQID,
                                     BatchSID,
                                     RecentWarehouseQID,
                                     RecentTransactionQID,
                                     RecentSID,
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
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Balances_Local]", YearQID, PeriodQID, WarehouseQID, SID, Method,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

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

            if (SID == null)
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
        public string iWrm_LocalBalances_Qry(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14].Length != 0)
                Where = Data[14];


            System.String Keyword = null;
            if (Data[15].Length != 0)
                Keyword = Data[15];


            System.String Order = null;
            if (Data[16].Length != 0)
                Order = Data[16];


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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);


            #region Balances_Local
            try
            {
                #region iWrm_Balances_Local_Sp_Qry  
                balances_Local.iWrm_Balances_Local_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
                {
                    if (!AcceptLocalBalances(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                   
                    if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Balances_Local_Fn_Count  
                TotalRecordsNo = balances_Local.iWrm_Balances_Local_Fn_Count(null, null, null, null, null);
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
                #region iWrm_Balances_Local_Sp_Qry_Count  
                balances_Local.iWrm_Balances_Local_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     YearQID,
                                     PeriodQID,
                                     WarehouseQID,
                                     Method,
                                     SID,
                                     ProductQID,
                                     ExtensionQID,
                                     ValueQID,
                                     BatchQID,
                                     BatchSID,
                                     RecentWarehouseQID,
                                     RecentTransactionQID,
                                     RecentSID,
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
           

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_LocalBalances_Qry_BalanceCost(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14].Length != 0)
                Where = Data[14];


            System.String Keyword = null;
            if (Data[15].Length != 0)
                Keyword = Data[15];


            System.String Order = null;
            if (Data[16].Length != 0)
                Order = Data[16];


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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);


            #region Balances_Local
            try
            {
                #region iWrm_Balances_Local_Sp_Qry  
                balances_Local.iWrm_Balances_Local_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
                {
                    if (!AcceptLocalBalances(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);                  

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                   
                    if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity")  || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("Cost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValueN2(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("ToDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateYearMonthValue(data);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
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


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Balances_Local_Fn_Count  
                TotalRecordsNo = balances_Local.iWrm_Balances_Local_Fn_Count(null, null, null, null, null);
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
                #region iWrm_Balances_Local_Sp_Qry_Count  
                balances_Local.iWrm_Balances_Local_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     YearQID,
                                     PeriodQID,
                                     WarehouseQID,
                                     Method,
                                     SID,
                                     ProductQID,
                                     ExtensionQID,
                                     ValueQID,
                                     BatchQID,
                                     BatchSID,
                                     RecentWarehouseQID,
                                     RecentTransactionQID,
                                     RecentSID,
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_LocalBalances_Qry_Date(string[] Credential, string[] Data)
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

            System.Guid? WarehouseClassQID = null;
            if (Data[0].Length != 0)
                WarehouseClassQID = new Guid(Data[0]);

            System.Guid? WarehouseDegreeQID = null;
            if (Data[1].Length != 0)
                WarehouseDegreeQID = new Guid(Data[1]);

            System.Guid? WarehouseTypeQID = null;
            if (Data[2].Length != 0)
                WarehouseTypeQID = new Guid(Data[2]);

            System.Guid? WarehouseQID = null;
            if (Data[3].Length != 0)
                WarehouseQID = new Guid(Data[3]);

            System.Guid? ProductTypeQID = null;
            if (Data[4].Length != 0)
                ProductTypeQID = new Guid(Data[4]);

            System.Guid? ProductCategoryQID = null;
            if (Data[5].Length != 0)
                ProductCategoryQID = new Guid(Data[5]);

            System.Guid? ProductClassQID = null;
            if (Data[6].Length != 0)
                ProductClassQID = new Guid(Data[6]);

            System.Guid? ProductSeasonQID = null;
            if (Data[7].Length != 0)
                ProductSeasonQID = new Guid(Data[7]);

            System.Guid? ProductFamilyQID = null;
            if (Data[8].Length != 0)
                ProductFamilyQID = new Guid(Data[8]);

            System.Guid? ProductBrandQID = null;
            if (Data[9].Length != 0)
                ProductBrandQID = new Guid(Data[9]);

            System.Guid? ProductMaterialQID = null;
            if (Data[10].Length != 0)
                ProductMaterialQID = new Guid(Data[10]);

            System.Guid? ProductDegreeQID = null;
            if (Data[11].Length != 0)
                ProductDegreeQID = new Guid(Data[11]);

            System.Guid? ProductVendorQID = null;
            if (Data[12].Length != 0)
                ProductVendorQID = new Guid(Data[12]);

            System.Guid? ProductOriginQID = null;
            if (Data[13].Length != 0)
                ProductOriginQID = new Guid(Data[13]);
           
            System.Guid? ProductQID = null;
            if (Data[14].Length != 0)
                ProductQID = new Guid(Data[14]);

            System.Guid? ExtensionQID = null;
            if (Data[15].Length != 0)
                ExtensionQID = new Guid(Data[15]);

            System.Guid? ValueQID = null;
            if (Data[16].Length != 0)
                ValueQID = new Guid(Data[16]);

            System.Guid? BatchQID = null;
            if (Data[17].Length != 0)
                BatchQID = new Guid(Data[17]);

            System.Int32? BatchSID = null;
            if (Data[18].Length != 0)
                BatchSID = Convert.ToInt16(Data[18]);

            System.DateTime? Date = null;
            if (Data[19].Length != 0)
                Date = Convert.ToDateTime(Data[19]);

            System.Boolean? ShowZeroBalance = null;
            if (Data[20].Length != 0)
                ShowZeroBalance = Convert.ToBoolean(Data[20]);

            System.Boolean? GroupWarehouses = null;
            if (Data[21].Length != 0)
                GroupWarehouses = Convert.ToBoolean(Data[21]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[22].Length != 0)
                Top = Data[22];

            System.String Where = null;
            if (Data[23].Length != 0)
                Where = Data[23];


            System.String Keyword = null;
            if (Data[24].Length != 0)
                Keyword = Data[24];


            System.String Order = null;
            if (Data[25].Length != 0)
                Order = Data[25];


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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);


            #region Balances_Local
            try
            {
                #region iWrm_Balances_Local_Sp_Qry  
                balances_Local.iWrm_Balances_Sp_Qry_Date(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    WarehouseClassQID,
                                                    WarehouseDegreeQID,
                                                    WarehouseTypeQID,
                                                    WarehouseQID,
                                                    ProductTypeQID,
                                                    ProductCategoryQID,
                                                    ProductClassQID,
                                                    ProductSeasonQID,
                                                    ProductFamilyQID,
                                                    ProductBrandQID,
                                                    ProductMaterialQID,
                                                    ProductDegreeQID,
                                                    ProductVendorQID,
                                                    ProductOriginQID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    Date,
                                                    ShowZeroBalance,
                                                    GroupWarehouses,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
                {
                    if (!AcceptLocalBalances(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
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
        public string iWrm_LocalBalances_Qry_Show(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? WarehouseQID = null;
            if (Data[2].Length != 0)
                WarehouseQID = new Guid(Data[2]);

            System.String Method = null;
            if (Data[3].Length != 0)
                Method = Data[3];

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Guid? ProductQID = null;
            if (Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Guid? ExtensionQID = null;
            if (Data[6].Length != 0)
                ExtensionQID = new Guid(Data[6]);

            System.Guid? ValueQID = null;
            if (Data[7].Length != 0)
                ValueQID = new Guid(Data[7]);

            System.Guid? BatchQID = null;
            if (Data[8].Length != 0)
                BatchQID = new Guid(Data[8]);

            System.Int32? BatchSID = null;
            if (Data[9].Length != 0)
                BatchSID = Convert.ToInt16(Data[9]);

            System.Guid? RecentWarehouseQID = null;
            if (Data[10].Length != 0)
                RecentWarehouseQID = new Guid(Data[10]);

            System.Guid? RecentTransactionQID = null;
            if (Data[11].Length != 0)
                RecentTransactionQID = new Guid(Data[11]);

            System.Int32? RecentSID = null;
            if (Data[12].Length != 0)
                RecentSID = Convert.ToInt16(Data[12]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14].Length != 0)
                Where = Data[14];


            System.String Keyword = null;
            if (Data[15].Length != 0)
                Keyword = Data[15];


            System.String Order = null;
            if (Data[16].Length != 0)
                Order = Data[16];
                       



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

            iCore.Wrm.iWrm_Balances_Local balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);


            #region Balances_Local
            try
            {
                #region iWrm_Balances_Local_Sp_Qry  
                balances_Local.iWrm_Balances_Local_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in balances_Local.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in balances_Local.Columns)
                {
                    if (!AcceptLocalBalancesShow(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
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


        string GetBalances_Local(System.Guid? YearQID, System.Guid? PeriodQID, System.Guid? WarehouseQID, System.Int32? SID, System.String Method)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? ProductQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Guid? BatchQID = null;
            System.Int32? BatchSID = null;
            System.Guid? RecentWarehouseQID = null;
            System.Guid? RecentTransactionQID = null;
            System.Int32? RecentSID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = "IsDeleted = 0";
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Balances_Local Balances_Local = new iCore.Wrm.iWrm_Balances_Local(Hallmark);

            #region GetBalances_Local
            Balances_Local.iWrm_Balances_Local_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    YearQID,
                                                    PeriodQID,
                                                    WarehouseQID,
                                                    Method,
                                                    SID,
                                                    ProductQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    BatchQID,
                                                    BatchSID,
                                                    RecentWarehouseQID,
                                                    RecentTransactionQID,
                                                    RecentSID,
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


            foreach (System.Data.DataRow dr in Balances_Local.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Balances_Local.Columns)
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
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "WarehouseQID": result = true; break;
                case "Method": result = true; break;
                case "SID": result = true; break;
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "ProductQID": result = true; break;
                case "Decimal": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "DateTime": result = true; break;
                case "RecentWarehouseQID": result = true; break;
                case "RecentTransactionQID": result = true; break;
                case "RecentSID": result = true; break;
                case "HistoryAgeDays": result = true; break;
                case "OpeningBalance": result = true; break;
                case "OpeningUnitCost": result = true; break;
                case "OpeningTotalCost": result = true; break;
                case "AddedQuantity": result = true; break;
                case "AddedTransactionCost": result = true; break;
                case "AddedAverageUnitCost": result = true; break;
                case "AddedTransactionCount": result = true; break;
                case "SubtractedQuantity": result = true; break;
                case "SubtractedTransactionCost": result = true; break;
                case "SubtractedAverageUnitCost": result = true; break;
                case "SubtractedTransactionCount": result = true; break;
                case "OverQuantity": result = true; break;
                case "OverTransactionCost": result = true; break;
                case "OverAverageUnitCost": result = true; break;
                case "OverTransactionCount": result = true; break;
                case "ShortageQuantity": result = true; break;
                case "ShortageTransactionCost": result = true; break;
                case "ShortageAverageUnitCost": result = true; break;
                case "ShortageTransactionCount": result = true; break;
                case "TransferInQuantity": result = true; break;
                case "TransferInCost": result = true; break;
                case "TransferInAverageUnitCost": result = true; break;
                case "TransferInTransactionCount": result = true; break;
                case "TransferOutQuantity": result = true; break;
                case "TransferOutTransactionCost": result = true; break;
                case "TransferOutAverageUnitCost": result = true; break;
                case "TransferOutTransactionCount": result = true; break;
                case "ConvertInQuantity": result = true; break;
                case "ConvertInCost": result = true; break;
                case "ConvertInAverageUnitCost": result = true; break;
                case "ConvertInTransactionCount": result = true; break;
                case "ConvertOutQuantity": result = true; break;
                case "ConvertOutTransactionCost": result = true; break;
                case "ConvertOutAverageUnitCost": result = true; break;
                case "ConvertOutTransactionCount": result = true; break;
                case "AllocatedQuantity": result = true; break;
                case "RemovedAllocateQuantity": result = true; break;
                case "MaximumQuantity": result = true; break;
                case "MinimumQuantity": result = true; break;
                case "ReorderPoint": result = true; break;
                case "ReorderQuantity": result = true; break;
                case "MaximumQuantityHistory": result = true; break;
                case "MinimumQuantityHistory": result = true; break;
                case "ReorderPointHistory": result = true; break;
                case "ReorderQuantityHistory": result = true; break;
                case "OnHand": result = true; break;
                case "OnHandCost": result = true; break;
                case "OnHandUnitCost": result = true; break;
                case "FreeQuantity": result = true; break;
                case "UnconfirmedAddedQuantity": result = true; break;
                case "UnconfirmedSubtractedQuantity": result = true; break;
                case "UnconfirmedOverQuantity": result = true; break;
                case "UnconfirmedShortageQuantity": result = true; break;
                case "UnconfirmedTransferInQuantity": result = true; break;
                case "UnconfirmedTransferOutQuantity": result = true; break;
                case "UnconfirmedConvertInQuantity": result = true; break;
                case "UnconfirmedConvertOutQuantity": result = true; break;
                case "UnconfirmedAllocatedQuantity": result = true; break;
                case "UnconfirmedRemovedAllocateQuantity": result = true; break;
                case "ForecastOnHand": result = true; break;
                case "IsClosed": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangMethod": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "RecentSID_Notes": result = true; break;
                case "iLangRecentSID_Notes": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "RecentWarehouseQID_Name": result = true; break;
                case "iLangRecentWarehouseQID_Name": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "ValueQID_iEntryTime": result = true; break;
                case "iLangValueQID_iEntryTime": result = true; break;
                case "RecentTransactionQID_Description": result = true; break;
                case "iLangRecentTransactionQID_Description": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "BatchSID_Notes": result = true; break;
                case "iLangBatchSID_Notes": result = true; break;
                case "BatchSID_Lot": result = true; break;
                case "FamilyQID_Name": result = true; break;
                case "VendorQID_Name": result = true; break;
                case "CategoryQID_Description": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalBalances(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ToDate": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "FamilyQID_Name": result = true; break;
                case "VendorQID_Name": result = true; break;
                case "CategoryQID_Description": result = true; break;
                case "Quantity": result = true; break;
                case "WarehouseQID": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "ProductQID": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "ValueSeries": result = true; break;
                case "OpeningBalance": result = true; break;
                case "OpeningUnitCost": result = true; break;
                case "OpeningTotalCost": result = true; break;
                case "AddedTransactionCost": result = true; break;
                case "AddedQuantity": result = true; break;
                case "SubtractedQuantity": result = true; break;
                case "SubtractedTransactionCost": result = true; break;
                case "TransferInQuantity": result = true; break;
                case "TransferOutQuantity": result = true; break;
                case "OnHand": result = true; break;
                case "ForecastOnHand": result = true; break;
                case "BatchSID_Lot": result = true; break;
                case "ExpiredDate": result = true; break;
                case "OverQuantity":  result = true; break; 
               case "OverTransactionCost":  result = true; break; 
               case "ShortageQuantity":  result = true; break; 
               case "ShortageTransactionCost":  result = true; break; 
               case "TransferInCost":  result = true; break; 
               case "TransferOutTransactionCost":  result = true; break; 
               case "OnHandCost":  result = true; break; 
               case "OnHandUnitCost":  result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalBalancesShow(string name)
        {
            bool result = false;
            switch (name)
            {

                case "WarehouseQID": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "ProductQID": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "BatchSID": result = true; break;
                case "BatchSID_Notes": result = true; break;
                case "OnHand": result = true; break;
                case "ForecastOnHand": result = true; break;
                case "GetDate": result = true; break;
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
