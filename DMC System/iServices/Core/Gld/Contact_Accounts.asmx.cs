using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using DMC_System.iServices.Core.Bas;
using DMC_System.iServices.Core.Pos;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Contact_Accounts
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Contact_Accounts : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Contact_Accounts()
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? AnalyticalQID = null;
            if (Data[5].Length != 0)
                AnalyticalQID = new Guid(Data[5]);

            System.Guid? AUnitQID = null;
            if (Data[6].Length != 0)
                AUnitQID = new Guid(Data[6]);

            System.Guid? BankAccountQID = null;
            if (Data[7].Length != 0)
                BankAccountQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Contact_Accounts.GetOrigin(
                    ChartQID,
                    ContactQID,
                    RepQID,
                    AccountQID,
                    CurrencyQID,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
                    iAccountQID);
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? AnalyticalQID = null;
            if (Data[5].Length != 0)
                AnalyticalQID = new Guid(Data[5]);

            System.Guid? AUnitQID = null;
            if (Data[6].Length != 0)
                AUnitQID = new Guid(Data[6]);

            System.Guid? BankAccountQID = null;
            if (Data[7].Length != 0)
                BankAccountQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                Contact_Accounts.GetView(
                  ChartQID,
                    ContactQID,
                    RepQID,
                    AccountQID,
                    CurrencyQID,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Contact_Accounts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contact_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contact_Accounts.Columns)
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
        public string iGld_Contact_Accounts_Qry(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? AnalyticalQID = null;
            if (Data[5].Length != 0)
                AnalyticalQID = new Guid(Data[5]);

            System.Guid? AUnitQID = null;
            if (Data[6].Length != 0)
                AUnitQID = new Guid(Data[6]);

            System.Guid? BankAccountQID = null;
            if (Data[7].Length != 0)
                BankAccountQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[8] != null && Data[8].Length != 0)
                Top = Data[8];

            System.String Where = null;
            if (Data[9] != null && Data[9].Length != 0)
                Where = Data[9];


            System.String Keyword = null;
            if (Data[10] != null && Data[10].Length != 0)
                Keyword = Data[10];


            System.String Order = null;
            if (Data[11] != null && Data[11].Length != 0)
                Order = Data[11];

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);
            #region Contact_Accounts_Qry
            try
            {
                Contact_Accounts.iGld_Contact_Accounts_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            ChartQID,
            ContactQID,
            RepQID,
            AccountQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in Contact_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contact_Accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion
            #region TotalRecordsNo
            int TotalRecordsNo = Contact_Accounts.iGld_Contact_Accounts_Fn_Count(null, null, null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Contact_Accounts.iGld_Contact_Accounts_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            ContactQID,
            RepQID,
            AccountQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultOfRecords);
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Contact_Accounts_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[4].Length != 0)
                CurrencyQID = new Guid(Data[4]);

            System.Guid? AnalyticalQID = null;
            if (Data[5].Length != 0)
                AnalyticalQID = new Guid(Data[5]);

            System.Guid? AUnitQID = null;
            if (Data[6].Length != 0)
                AUnitQID = new Guid(Data[6]);

            System.Guid? BankAccountQID = null;
            if (Data[7].Length != 0)
                BankAccountQID = new Guid(Data[7]);

            System.String Notes = null;
            if (Data[8].Length != 0)
                Notes = Data[8];

            System.Boolean? IsEnabled = null;
            if (Data[9].Length != 0)
                IsEnabled = Convert.ToBoolean(Data[9]);


            System.Guid? iAccountQID = null;

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "iGld-Contact-Accounts";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            try
            {
                Contact_Accounts.iGld_Contact_Accounts_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ContactQID,
             RepQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             Notes,
             IsEnabled,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Contact_Accounts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Contact_Accounts_Qry(ChartQID, ContactQID, RepQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Contact_Accounts_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);

            System.Guid? ContactQID = null;
            if (Data[2].Length != 0)
                ContactQID = new Guid(Data[2]);

            System.Guid? ContactQIDOld = null;
            if (Data[3].Length != 0)
                ContactQIDOld = new Guid(Data[3]);

            System.Guid? RepQID = null;
            if (Data[4].Length != 0)
                RepQID = new Guid(Data[4]);

            System.Guid? RepQIDOld = null;
            if (Data[5].Length != 0)
                RepQIDOld = new Guid(Data[5]);

            System.Guid? AccountQID = null;
            if (Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);

            System.String Notes = null;
            if (Data[11].Length != 0)
                Notes = Data[11];

            System.Boolean? IsEnabled = null;
            if (Data[12].Length != 0)
                IsEnabled = Convert.ToBoolean(Data[12]);


            System.Guid? iAccountQID = null;

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "iGld-Contact-Accounts";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            try
            {
                Contact_Accounts.iGld_Contact_Accounts_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
               ContactQID,
               ContactQIDOld,
             RepQID,
             RepQIDOld,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             Notes,
             IsEnabled,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Contact_Accounts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contact_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contact_Accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Contact_Accounts_Qry(ChartQID, ContactQID, RepQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Contact_Accounts_Del(string[] Credential, string[] Data)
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

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[3].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[3]);

            System.Int32? iReference = null;
            if (Data[4].Length != 0)
                iReference = Convert.ToInt32(Data[4]);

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

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            try
            {
                Contact_Accounts.iGld_Contact_Accounts_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            ContactQID,
            RepQID,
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contact_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contact_Accounts.Columns)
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "ContactQID": result = true; break;
                case "RepQID": result = true; break;
                case "AccountQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "Notes": result = true; break;
                case "IsEnabled": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangNotes": result = true; break;
                case "AccountQID_Name": result = true; break;
                case "AccountQID_iUID": result = true; break;
                case "iLangAccountQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "iLangBankAccountQID_Description": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ChartQID_Name": result = true; break;
                case "iLangChartQID_Name": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "iLangContactQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
            }
            return result;
        }

        string Get_iGld_Contact_Accounts_Qry(System.Guid? ChartQID, System.Guid? ContactQID, System.Guid? RepQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? AccountQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? BankAccountQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Contact_Accounts Contact_Accounts = new iCore.Gld.iGld_Contact_Accounts(Hallmark);

            Contact_Accounts.iGld_Contact_Accounts_Sp_Qry(

              ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            ChartQID,
            ContactQID,
            RepQID,
            AccountQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contact_Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contact_Accounts.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

    }
}
