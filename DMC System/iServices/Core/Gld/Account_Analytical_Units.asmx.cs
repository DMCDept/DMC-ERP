using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Account_Analytical_Units : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Account_Analytical_Units()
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = account_Analytical_Units.GetOrigin(
                    ChartQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "AccountQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "ValPct": result = true; break;
                case "Value": result = true; break;
                case "Note": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;

                default: result = false; break;
            }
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            if (Data[4].Length != 0)
                iAccountQID = new Guid(Data[4]);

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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = account_Analytical_Units.GetView(
                    ChartQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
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
        public string iGld_Account_Analytical_Units_Qry(string[] Credential, string[] Data)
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];


            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];


            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];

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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);

            try
            {
                account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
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


            foreach (System.Data.DataRow dr in account_Analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in account_Analytical_Units.Columns)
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
        public string iGld_Account_Analytical_Units_Count(string[] Credential, string[] Data)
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;

            System.String iUser = HttpContext.Current.User.Identity.Name; ;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Where = null;
            System.String Keyword = null;
            System.Int32? NoOfRecords = null;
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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);


            try
            {
                account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Account_Analytical_Units_Ins(string[] Credential, string[] Data)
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Byte? ValPct = null;
            if (Data[4].Length != 0)
                ValPct = Convert.ToByte(Data[4]);

            System.Decimal? Value = null;
            if (Data[5].Length != 0)
                Value = Convert.ToDecimal(Data[5]);

            System.String Note = null;
            if (Data[6].Length != 0)
                Note = Data[6];

            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[7].Length != 0)
                iEntry = Data[7];

            System.DateTime? iEntryTime = null;
            if (Data[8].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[8]);

            System.String iEntrySystem = null;
            if (Data[9].Length != 0)
                iEntrySystem = Data[9];


            System.String iEntryDevice = null;
            if (Data[10].Length != 0)
                iEntryDevice = Data[10];


            System.String iUser = null;
            if (Data[11].Length != 0)
                iUser = Data[11];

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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);


            try
            {
                account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ChartQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    ValPct,
                    Value,
                    Note,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + account_Analytical_Units.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Geti_Gld_Account_Analytical_Units_Qry(ChartQID, AccountQID, AnalyticalQID, AUnitQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Account_Analytical_Units_Upd(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                ChartQID = new Guid(Data[3]);


            System.Guid? ChartQIDOld = null;
            if (Data[3].Length != 0)
                ChartQIDOld = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? AccountQIDOld = null;
            if (Data[3].Length != 0)
                AccountQIDOld = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AnalyticalQIDOld = null;
            if (Data[3].Length != 0)
                AnalyticalQIDOld = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[5].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? AUnitQIDOld = null;
            if (Data[5].Length != 0)
                AUnitQIDOld = new Guid(Data[3]);



            System.Byte? ValPct = null;
            if (Data[9].Length != 0)
                ValPct = Convert.ToByte(Data[9]);

            System.Decimal? Value = null;
            if (Data[9].Length != 0)
                Value = Convert.ToDecimal(Data[9]);

            System.String Note = null;
            if (Data[9].Length != 0)
                Note = Data[9];

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[9].Length != 0)
                iModify = Data[9];

            System.DateTime? iModifyTime = null;
            if (Data[9].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[9]);


            System.String iModifySystem = null;
            if (Data[9].Length != 0)
                iModifySystem = Data[9];

            System.String iModifyDevice = null;
            if (Data[9].Length != 0)
                iModifyDevice = Data[9];

            System.String iUser = null;
            if (Data[9].Length != 0)
                iUser = Data[9];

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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);


            try
            {
                account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   ChartQIDOld,
                   AccountQID,
                   AccountQIDOld,
                   AnalyticalQID,
                   AnalyticalQIDOld,
                   AUnitQID,
                   AUnitQIDOld,
                   ValPct,
                   Value,
                   Note,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + account_Analytical_Units.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in account_Analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in account_Analytical_Units.Columns)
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
        public string iGld_Account_Analytical_Units_Del(string[] Credential, string[] Data)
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

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);


            try
            {
                account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Del(
            ChartQID,
            AccountQID,
            AnalyticalQID,
            AUnitQID);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in account_Analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in account_Analytical_Units.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            //result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }


        string Geti_Gld_Account_Analytical_Units_Qry(System.Guid? ChartQID, System.Guid? AccountQID, System.Guid? AnalyticalQID, System.Guid? AUnitQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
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

            iCore.GLD.iGld_Account_Analytical_Units account_Analytical_Units = new iCore.GLD.iGld_Account_Analytical_Units(Hallmark);

            account_Analytical_Units.iGld_Account_Analytical_Units_Sp_Qry(
               ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            ChartQID,
            AccountQID,
            AnalyticalQID,
            AUnitQID,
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


            foreach (System.Data.DataRow dr in account_Analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in account_Analytical_Units.Columns)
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
