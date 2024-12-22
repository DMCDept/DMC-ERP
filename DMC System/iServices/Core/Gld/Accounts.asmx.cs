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
    /// Summary description for Accounts
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Accounts : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;
        iCore.GLD.iGld_Accounts accountsTree = null;

        public Accounts()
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);


            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = accounts.GetOrigin(
                ChartQID,
                iQID,
                ParentAccountQID,
                AccountantQID,
                CurrencyQID,
                AnalyticalQID,
                AUnitQID,
                BankAccountQID,
                ClassQID,
                CategoryQID,
                ClosingAccountQID,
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
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "ParentAccountQID": result = true; break;
                case "AccountantQID": result = true; break;
                case "Impact": result = true; break;
                case "CurrencyQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "ClosingAccountQID": result = true; break;
                case "IsActive": result = true; break;
                case "iLevel": result = true; break;
                case "iSub": result = true; break;
                case "iPath": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangName": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangiPath": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ChartQID_Name": result = true; break;
                case "iLangChartQID_Name": result = true; break;
                case "ParentAccountQID_Name": result = true; break;
                case "iLangParentAccountQID_Name": result = true; break;
                case "ClosingAccountQID_Name": result = true; break;
                case "iLangClosingAccountQID_Name": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "iLangBankAccountQID_Description": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "iLangClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "iLangCategoryQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "AccountantQID_Name": result = true; break;

                default: result = false; break;
            }
            return result;
        }



        bool Accept_Select_commend(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
               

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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);


            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            if (Data[11].Length != 0)
                iAccountQID = new Guid(Data[11]);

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

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = accounts.GetView(
                ChartQID,
                iQID,
                ParentAccountQID,
                AccountantQID,
                CurrencyQID,
                AnalyticalQID,
                AUnitQID,
                BankAccountQID,
                ClassQID,
                CategoryQID,
                ClosingAccountQID,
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
        public string iGld_Accounts_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);

            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];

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

            if (Keyword != null && !Keyword.Contains("%"))
                Keyword += "%";

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                accounts.iGld_Accounts_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ParentAccountQID,
             AccountantQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            #region TotalRecordsNo
            int TotalRecordsNo = accounts.iGld_Accounts_Fn_Count(null, null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            accounts.iGld_Accounts_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            iQID,
            ParentAccountQID,
            AccountantQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            ClassQID,
            CategoryQID,
            ClosingAccountQID,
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
        public string iGld_Accounts_Qry_Select_Commend(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);

            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];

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

            if (Keyword != null && !Keyword.Contains("%"))
                Keyword += "%";

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                accounts.iGld_Accounts_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ParentAccountQID,
             AccountantQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in accounts.Columns)
                {
                    if (!Accept_Select_commend(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }





        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Accounts_Qry_TreeView(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);

            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];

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

            //System.Int32? iLevel = null;
            //if (Data[15].Length != 0)
            //    iLevel = Convert.ToInt32(Data[15]);

            //System.Int32? iSub = null;
            //if (Data[16].Length != 0)
            //    iSub = Convert.ToInt32(Data[16]);

            //System.String iPath = null;
            //if (Data[17].Length != 0)
            //    iPath = Data[17];

            //System.String Name = null;
            //if (Data[18].Length != 0)
            //    Name = Data[18];

            //System.String iUID = null;
            //if (Data[19].Length != 0)
            //    iUID = Data[19];



            //AccountTreeRoot(ChartQID);

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                accounts.iGld_Accounts_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ParentAccountQID,
             AccountantQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            #region NoOfRecordGrid
            int NoOfRecord = accounts.iGld_Accounts_Fn_Count(ChartQID, iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion

            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            accounts.iGld_Accounts_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            iQID,
            ParentAccountQID,
            AccountantQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            ClassQID,
            CategoryQID,
            ClosingAccountQID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultNoOfRecord);
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"NoOfRecord\":\"";
            result += NoOfRecord.ToString() + "\"";
            result += ",\n\"ResultNoOfRecord\":\"";
            result += ResultNoOfRecord.ToString() + "\"";
            result += ",\n\"NoOfRecordGrid\":\"";
            result += NoOfRecordGrid.ToString() + "\"";
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Accounts_Sp_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ParentAccountQID = null;
            if (Data[2].Length != 0)
                ParentAccountQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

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

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);

            System.Guid? ClosingAccountQID = null;
            if (Data[10].Length != 0)
                ClosingAccountQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];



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

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            //try
            //{
            //    accounts.iGld_Accounts_Sp_Qry(
            // ref iAffectedRowsNo,
            // iSession,
            // iLang,
            // ref iProcess,
            // ChartQID,
            // iQID,
            // ParentAccountQID,
            // AccountantQID,
            // CurrencyQID,
            // AnalyticalQID,
            // AUnitQID,
            // BankAccountQID,
            // ClassQID,
            // CategoryQID,
            // ClosingAccountQID,
            // iAccountQID,
            // iUser,
            // ref iMessage,
            // ref iMessageText,
            // Top,
            // Where,
            // Keyword,
            // Order);
            //    if (iMessageText != null)
            //        iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            //}
            //catch (Exception e)
            //{
            //    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
            //    return result;
            //}


            JavaScriptSerializer Js = new JavaScriptSerializer();
            //Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in accounts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            #region NoOfRecordGrid
            int NoOfRecord = accounts.iGld_Accounts_Fn_Count(ChartQID, iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion

            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            accounts.iGld_Accounts_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            iQID,
            ParentAccountQID,
            AccountantQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
            ClassQID,
            CategoryQID,
            ClosingAccountQID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultNoOfRecord);
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"NoOfRecord\":\"";
            result += NoOfRecord.ToString() + "\"";
            result += ",\n\"ResultNoOfRecord\":\"";
            result += ResultNoOfRecord.ToString() + "\"";
            result += ",\n\"NoOfRecordGrid\":\"";
            result += NoOfRecordGrid.ToString() + "\"";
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
        public string iGld_Accounts_Ins(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Int32? ID = null;
            if (Data[2].Length != 0 && Data[2] != null)
                ID = Convert.ToInt32(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.String Name = null;
            if (Data[4].Length != 0 && Data[4] != null)
                Name = Data[4];

            System.String Description = null;
            if (Data[5].Length != 0 && Data[5] != null)
                Description = Data[5];

            System.Guid? ParentAccountQID = null;
            if (Data[6].Length != 0)
                ParentAccountQID = new Guid(Data[6]);

            System.Guid? AccountantQID = null;
            if (Data[7].Length != 0)
                AccountantQID = new Guid(Data[7]);

            System.String Impact = null;
            if (Data[8].Length != 0)
                Impact = Data[8];

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Guid? AnalyticalQID = null;
            if (Data[10].Length != 0)
                AnalyticalQID = new Guid(Data[10]);

            System.Guid? AUnitQID = null;
            if (Data[11].Length != 0)
                AUnitQID = new Guid(Data[11]);

            System.Guid? BankAccountQID = null;
            if (Data[12].Length != 0)
                BankAccountQID = new Guid(Data[12]);

            System.Guid? ClassQID = null;
            if (Data[13].Length != 0)
                ClassQID = new Guid(Data[13]);

            System.Guid? CategoryQID = null;
            if (Data[14].Length != 0)
                CategoryQID = new Guid(Data[14]);

            System.Guid? ClosingAccountQID = null;
            if (Data[15].Length != 0)
                ClosingAccountQID = new Guid(Data[15]);

            System.Boolean? IsActive = null;
            if (Data[16].Length != 0)
                IsActive = Convert.ToBoolean(Data[16]);

            System.Int32? iLevel = null;
            if (Data[17].Length != 0 && Data[17] != null)
                iLevel = Convert.ToInt32(Data[17]);

            System.Int32? iSub = null;
            if (Data[18].Length != 0 && Data[18] != null)
                iSub = Convert.ToInt32(Data[18]);

            System.String iPath = null;
            if (Data[19].Length != 0 && Data[19] != null)
                iPath = Data[19];


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iGld-Accounts";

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

            iCore.GLD.iGld_Accounts Accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                Accounts.iGld_Accounts_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ref iQID,
             ID,
             iUID,
             Name,
             Description,
             ParentAccountQID,
             AccountantQID,
             Impact,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
             IsActive,
             iLevel,
             iSub,
             iPath,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
              iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Accounts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Accounts_Qry(ChartQID, iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Accounts_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? iQIDOld = null;
            if (Data[3].Length != 0)
                iQIDOld = new Guid(Data[3]);

            System.Int32? ID = null;
            if (Data[4].Length != 0)
                ID = Convert.ToInt32(Data[4]);

            System.String iUID = null;
            if (Data[5].Length != 0)
                iUID = Data[5];

            System.String Name = null;
            if (Data[6].Length != 0)
                Name = Data[6];

            System.String Description = null;
            if (Data[7].Length != 0)
                Description = Data[7];

            System.Guid? ParentAccountQID = null;
            if (Data[8].Length != 0)
                ParentAccountQID = new Guid(Data[8]);

            System.Guid? AccountantQID = null;
            if (Data[9].Length != 0)
                AccountantQID = new Guid(Data[9]);

            System.String Impact = null;
            if (Data[10].Length != 0)
                Impact = Data[10];

            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Guid? AnalyticalQID = null;
            if (Data[12].Length != 0)
                AnalyticalQID = new Guid(Data[12]);

            System.Guid? AUnitQID = null;
            if (Data[13].Length != 0)
                AUnitQID = new Guid(Data[13]);

            System.Guid? BankAccountQID = null;
            if (Data[14].Length != 0)
                BankAccountQID = new Guid(Data[14]);

            System.Guid? ClassQID = null;
            if (Data[15].Length != 0)
                ClassQID = new Guid(Data[15]);

            System.Guid? CategoryQID = null;
            if (Data[16].Length != 0)
                CategoryQID = new Guid(Data[16]);

            System.Guid? ClosingAccountQID = null;
            if (Data[17].Length != 0)
                ClosingAccountQID = new Guid(Data[17]);

            System.Boolean? IsActive = null;
            if (Data[18].Length != 0)
                IsActive = Convert.ToBoolean(Data[18]);

            System.Int32? iLevel = null;
            if (Data[19].Length != 0)
                iLevel = Convert.ToInt32(Data[19]);

            System.Int32? iSub = null;
            if (Data[20].Length != 0)
                iSub = Convert.ToInt32(Data[20]);

            System.String iPath = null;
            if (Data[21].Length != 0)
                iPath = Data[21];


            System.Guid? iAccountQID = null;

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iGld-Accounts";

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

            iCore.GLD.iGld_Accounts Accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                Accounts.iGld_Accounts_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             iQID,
             iQIDOld,
             ID,
             iUID,
             Name,
             Description,
             ParentAccountQID,
             AccountantQID,
             Impact,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
             IsActive,
             iLevel,
             iSub,
             iPath,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText); ;
                iMessageText = "Number of effected rows is " + Accounts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Accounts.Columns)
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
        public string iGld_Accounts_Del(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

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

            iCore.GLD.iGld_Accounts Accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                Accounts.iGld_Accounts_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Accounts.Columns)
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

        string Get_iGld_Accounts_Qry(System.Guid? ChartQID, System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;
            //System.Guid? iQID = null;
            System.Guid? ParentAccountQID = null;
            System.Guid? AccountantQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? BankAccountQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? ClosingAccountQID = null;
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

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            accounts.iGld_Accounts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ParentAccountQID,
             AccountantQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             ClosingAccountQID,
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


            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in accounts.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string AccountTreeRoot(string[] Credential, System.Guid? ChartQID)
        {
            string result = "";

            result = AccountTree(ChartQID, null);

            return result;
        }



        public string AccountTree(System.Guid? ChartQID, System.Guid? ParentAccountQID)
        {
            string result = "";

            #region Paramater

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Accounts";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];

            #endregion

            iCore.GLD.iGld_Accounts accounts = new iCore.GLD.iGld_Accounts(Hallmark);

            try
            {
                accounts.iGld_Accounts_Sp_Level(iSession, iLang, ref iProcess, ChartQID, iAccountQID, iEntry, iEntryTime, iEntrySystem, iEntryDevice, iUser, ref iMessage, ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iQID = null;
            //System.Guid? ParentAccountQID = null;
            System.Guid? AccountantQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? BankAccountQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? ClosingAccountQID = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;

            //System.Int32? iLevel = null;
            System.Int32? iSub = null;
            // System.String iPath = null;
            System.String Name = null;
            System.String iUID = null;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            if (ParentAccountQID == null)
                Where = "[iLevel] = '1' AND [ParentAccountQID] IS NULL";

            Order = "Order By [iUID] ASC";

            try
            {
                accounts.iGld_Accounts_Sp_Qry(ref iAffectedRowsNo,
                 iSession,
                 iLang,
                 ref iProcess,
                 ChartQID,
                 iQID,
                 ParentAccountQID,
                 AccountantQID,
                 CurrencyQID,
                 AnalyticalQID,
                 AUnitQID,
                 BankAccountQID,
                 ClassQID,
                 CategoryQID,
                 ClosingAccountQID,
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

            result = "[";
            bool IsFirst = true;
            foreach (System.Data.DataRow dr in accounts.Rows)
            {
                if (!IsFirst)
                    result += ",";
                Name = dr["Name"].ToString();
                iUID = dr["iUID"].ToString();
                iQID = (Guid)dr["iQID"];
                iSub = (Int32)dr["iSub"];

                result += "{";
                result += "\"text\": \" <div class = 'row'>";
                result += " <div class = 'col-md-9'>" + Name + " - (" + iUID + ")";
                result += "</div>";
                result += " <div class = 'col-md-3'>";
                result += "   <button type='button' data-toggle='modal' data-target='#exampleModal' name='" + ChartQID + ";" + iQID + "' onclick='Accounts_Qry_form(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-info'> <i class='fas fa-search'></i> </button>";
                result += "   <button type='button' name='" + ChartQID + ";" + iQID + "' onclick='DeletAccounts(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-danger'> <i class='ti-trash'></i> </button>";
                result += "   <button type='button' data-toggle='modal' data-target='#exampleModal' name='" + iQID + "' onclick='ClearAllfeilds(); AssignParentAccount(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-success'> <i class='mdi mdi-account-plus'></i></button>";
                result += "</div>";
                result += "</div>\"";
                result += ", \n \"href\": \"#" + iQID + "\",\n";
                result += "\"tag\" : [\"" + iSub + "\"]";

                if (iSub != 0)
                {
                    result += ", \n \"nodes\": " + AccountTree(ChartQID, iQID);
                }

                IsFirst = false;
                result += "}\n";
            }
            result += "]";

            return result;
        }

        public string AccountTree2(System.Guid? ChartQID, System.Guid? ParentAccountQID)
        {
            string result = "";

            #region Paramater

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Accounts";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];

            #endregion
            System.Guid? iQID = null;

            if (accountsTree == null)
            {
                accountsTree = new iCore.GLD.iGld_Accounts(Hallmark);

                try
                {
                    accountsTree.iGld_Accounts_Sp_Level(iSession, iLang, ref iProcess, ChartQID, iAccountQID, iEntry, iEntryTime, iEntrySystem, iEntryDevice, iUser, ref iMessage, ref iMessageText);
                }
                catch (Exception e)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                    return result;
                }

                #region Paramater
                System.Int32 iAffectedRowsNo = 0;

                //System.Guid? ParentAccountQID = null;
                System.Guid? AccountantQID = null;
                System.Guid? CurrencyQID = null;
                System.Guid? AnalyticalQID = null;
                System.Guid? AUnitQID = null;
                System.Guid? BankAccountQID = null;
                System.Guid? ClassQID = null;
                System.Guid? CategoryQID = null;
                System.Guid? ClosingAccountQID = null;
                System.String Top = null;
                System.String Where = null;
                System.String Keyword = null;
                System.String Order = null;

                //System.Int32? iLevel = null;

                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
                #endregion

                //if (ParentAccountQID == null)
                //    Where = "[iLevel] = '1' AND [ParentAccountQID] IS NULL";

                Order = "Order By [iUID] ASC";

                try
                {
                    accountsTree.iGld_Accounts_Sp_Qry(ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     ChartQID,
                     iQID,
                     ParentAccountQID,
                     AccountantQID,
                     CurrencyQID,
                     AnalyticalQID,
                     AUnitQID,
                     BankAccountQID,
                     ClassQID,
                     CategoryQID,
                     ClosingAccountQID,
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
            }

            System.Int32? iSub = null;
            // System.String iPath = null;
            System.String Name = null;
            System.String iUID = null;

            result = "[";
            bool IsFirst = true;
            foreach (System.Data.DataRow dr in accountsTree.Rows)
            {
                if (ParentAccountQID == null && dr["ParentAccountQID"] != DBNull.Value)
                    continue;

                Name = dr["Name"].ToString();
                iUID = dr["iUID"].ToString();
                iQID = (Guid)dr["iQID"];
                iSub = (Int32)dr["iSub"];
                Guid? PAccountQID = null;

                if (dr["ParentAccountQID"] != DBNull.Value)
                    PAccountQID = (Guid?)dr["ParentAccountQID"];

                if (ParentAccountQID != PAccountQID)
                    continue;


                if (!IsFirst)
                    result += ",";



                result += "{";
                result += "\"text\": \" <div class = 'row'>";
                result += " <div class = 'col-md-9'>" + Name + " - (" + iUID + ")";
                result += "</div>";
                result += " <div class = 'col-md-3'>";
                result += "   <button type='button' data-toggle='modal' data-target='#exampleModal' name='" + ChartQID + ";" + iQID + "' onclick='Accounts_Qry_form(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-info'> <i class='fas fa-search'></i> </button>";
                result += "   <button type='button' name='" + ChartQID + ";" + iQID + "' onclick='DeletAccounts(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-danger'> <i class='ti-trash'></i> </button>";
                //result += "   <button type='button' data-toggle='modal' data-target='#exampleModal' name='" + iQID + "' onclick='ClearAllfeilds(); AssignParentAccount(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-success' style='width: 40 %; border - radius:5px'> <i class='mdi mdi-account-plus'></i> </button>\"";
                result += "   <button type='button' data-toggle='modal' data-target='#exampleModal' name='" + iQID + "' onclick='ClearAllfeilds(); AssignParentAccount(this.name)' class='btn waves-effect waves-light btn-rounded btn-sm btn-success'> <i class='mdi mdi-account-plus'></i></button>";
                result += "</div>";
                result += "</div>\"";
                result += ", \n \"href\": \"#" + iQID + "\",\n";
                result += "\"tag\" : [\"" + iSub + "\"]";

                if (iSub != 0)
                {
                    result += ", \n \"nodes\": " + AccountTree(ChartQID, iQID);
                }

                IsFirst = false;
                result += "}\n";
            }
            result += "]";

            return result;
        }

    }
}
