using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Trg
{
    /// <summary>
    /// Summary description for BoardPolicies
    /// </summary>
    [WebService(Namespace = "http://dmc-eg.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class BoardPolicies : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public BoardPolicies()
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
            // System.Guid? iQID, System.Guid? PeriodQID, System.Guid? iAccountQID
            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);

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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = policies.GetOrigin(
                    iQID,
                    PeriodQID,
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);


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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            string iMessageText = "";

            try
            {
                policies.GetView(
                      iQID,
                      PeriodQID,
                      iAccountQID);
                iMessageText = "Number of effected rows is " + policies.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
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
        public string iSet_Periods_Sp_Qry(string[] Credential, string[] Data)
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


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[1].Length != 0)
                Top = Data[1];

            System.String Where = null;
            if (Data[2].Length != 0)
                Where = Data[2];


            System.String Keyword = null;
            if (Data[3].Length != 0)
                Keyword = Data[3];


            System.String Order = null;
            if (Data[4].Length != 0)
                Order = Data[4];

            System.Data.DataRow iAcc;
            if (Data[5].Length != 0)
            {
                if (Data[5] != "undefined")
                {
                    iAccountQID = new Guid(Data[5]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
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

            iCore.Set.iSet_Periods periods = new iCore.Set.iSet_Periods(Hallmark);

            try
            {
                periods.iSet_Periods_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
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

            #region periods

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in periods.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in periods.Columns)
                {
                    if (!AcceptPeriods(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            #endregion

            iCore.Account.iAcc_Accounts acc_Accounts = new iCore.Account.iAcc_Accounts(Hallmark);

            #region acc_Accounts
            Order = null;
            Where = null;
            acc_Accounts.iAcc_Accounts_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> accountsrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> accountsrow;


            foreach (System.Data.DataRow dr in acc_Accounts.Rows)
            {
                accountsrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in acc_Accounts.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptAccounts(dc.ColumnName))
                        accountsrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                accountsrows.Add(accountsrow);
            }
            #endregion

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            #region Policies
            //Order = null;
            //Where = null;
            policies.iTrg_Policies_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, null, null);

            List<Dictionary<string, string>> policyrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> policyrow;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                policyrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (Accept(dc.ColumnName))
                        policyrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                policyrows.Add(policyrow);
            }
            #endregion



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataAccounts\":";
            result += Js.Serialize(accountsrows);
            result += ",\n\"iDataPolicies\":";
            result += Js.Serialize(policyrows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[2].Length != 0)
                Top = Data[2];

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];


            System.String Order = null;
            if (Data[5].Length != 0)
                Order = Data[5];

            System.Data.DataRow iAcc;
            if (Data[6] != null && Data[6].Length != 0)
            {
                if (Data[6] != "undefined")
                {
                    iAccountQID = new Guid(Data[6]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            try
            {
                policies.iTrg_Policies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             PeriodQID,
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


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            iCore.Trg.iTrg_Policies PoliciesTotal = PeriodsTotal(policies);

            #region Policies Total

            List<Dictionary<string, string>> policytotalrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> policytotalrow;


            foreach (System.Data.DataRow dr in PoliciesTotal.Rows)
            {
                policytotalrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in PoliciesTotal.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (Accept(dc.ColumnName))
                        policytotalrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                policytotalrows.Add(policytotalrow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataPoliciesTotal\":";
            result += Js.Serialize(policytotalrows);
            result += "\n}";

            return result;
        }

        iCore.Trg.iTrg_Policies PeriodsTotal(iCore.Trg.iTrg_Policies iTrg_Policies)
        {
            iCore.Trg.iTrg_Policies result = new iCore.Trg.iTrg_Policies();

            System.Data.DataRow dataRow = result.NewRow();
            foreach (System.Data.DataColumn dc in iTrg_Policies.Columns)
            {
                dataRow[dc.ColumnName] = iTrg_Policies.Rows[0][dc.ColumnName];
            }

            //dataRow["Planned"] = iTrg_Policies.Compute("SUM(Planned)", "");
            double PlannedTotal = Convert.ToDouble(iTrg_Policies.Compute("SUM(Planned)", ""));
            dataRow["Planned"] = PlannedTotal;

            double Actual = Convert.ToDouble(iTrg_Policies.Compute("SUM(Actual)", ""));
            dataRow["Actual"] = Actual;

            double Achievement = Convert.ToDouble(iTrg_Policies.Compute("SUM(Achievement)", ""));
            dataRow["Achievement"] = Achievement;

            double ActualTimePct = Convert.ToDouble(iTrg_Policies.Compute("SUM(ActualTimePct)", ""));
            dataRow["ActualTimePct"] = ActualTimePct;

            double PlannedTimePct = Convert.ToDouble(iTrg_Policies.Compute("SUM(PlannedTimePct)", ""));
            dataRow["PlannedTimePct"] = PlannedTimePct;

            double TimePct = Convert.ToDouble(iTrg_Policies.Compute("SUM(TimePct)", ""));
            dataRow["TimePct"] = TimePct;

            double MotivatePct = Convert.ToDouble(iTrg_Policies.Compute("SUM(MotivatePct)", ""));
            dataRow["MotivatePct"] = MotivatePct;

            result.Rows.Add(dataRow);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Details_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[2].Length != 0)
                Top = Data[2];

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];


            System.String Order = null;
            if (Data[5].Length != 0)
                Order = Data[5];

            System.Data.DataRow iAcc;
            if (Data[6].Length != 0)
            {
                if (Data[6] != "undefined")
                {
                    iAccountQID = new Guid(Data[6]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            try
            {
                policies.iTrg_Policies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             PeriodQID,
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

            #region policies
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    row.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                rows.Add(row);
            }
            #endregion

            iCore.Trg.iTrg_Policy_Details policy_details = new iCore.Trg.iTrg_Policy_Details(Hallmark);

            #region Policy_Details
            policy_details.iTrg_Policy_Details_Sp_Qry(ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> detailrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> detailrow;


            foreach (System.Data.DataRow dr in policy_details.Rows)
            {
                detailrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_details.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    detailrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                detailrows.Add(detailrow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataDetails\":";
            result += Js.Serialize(detailrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Coordinators_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);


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
            if (Data[7].Length != 0)
            {
                if (Data[5] != "undefined")
                {
                    iAccountQID = new Guid(Data[7]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            try
            {
                policies.iTrg_Policies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             PeriodQID,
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

            #region policies
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    row.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                rows.Add(row);
            }
            #endregion

            iCore.Trg.iTrg_Policy_Details policy_Details = new iCore.Trg.iTrg_Policy_Details(Hallmark);

            #region Policy_Details

            Order = "Order By StartDate ASC";
            policy_Details.iTrg_Policy_Details_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> detailrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> detailrow;


            foreach (System.Data.DataRow dr in policy_Details.Rows)
            {
                detailrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_Details.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptPolicyDetails(dc.ColumnName))
                        detailrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                detailrows.Add(detailrow);
            }
            #endregion


            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);

            #region Policy_coordinators
            Order = "Order By Achievement DESC";
            policy_coordinators.iTrg_Policy_Coordinators_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> coordrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> coordrow;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                coordrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptCoordinators(dc.ColumnName))
                        coordrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                coordrows.Add(coordrow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataDetails\":";
            result += Js.Serialize(detailrows);
            result += ",\n\"iDataCoordinators\":";
            result += Js.Serialize(coordrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Customers_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CustomerQID = null;
            if (Data[2].Length != 0)
                CustomerQID = new Guid(Data[2]);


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
            if (Data[7].Length != 0)
            {
                if (Data[5] != "undefined")
                {
                    iAccountQID = new Guid(Data[7]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            try
            {
                policies.iTrg_Policies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             PeriodQID,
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

            #region policies
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    row.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                rows.Add(row);
            }
            #endregion

            iCore.Trg.iTrg_Policy_Details policy_Details = new iCore.Trg.iTrg_Policy_Details(Hallmark);

            #region Policy_Details

            Order = "Order By StartDate ASC";
            policy_Details.iTrg_Policy_Details_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> detailrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> detailrow;


            foreach (System.Data.DataRow dr in policy_Details.Rows)
            {
                detailrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_Details.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptPolicyDetails(dc.ColumnName))
                        detailrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                detailrows.Add(detailrow);
            }
            #endregion


            iCore.Trg.iTrg_Policy_Customers policy_customers = new iCore.Trg.iTrg_Policy_Customers(Hallmark);
            #region Policy_customers
            Order = "Order By Achievement DESC";
            policy_customers.iTrg_Policy_Customers_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> custrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> custrow;


            foreach (System.Data.DataRow dr in policy_customers.Rows)
            {
                custrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_customers.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptCustomers(dc.ColumnName))
                        custrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                custrows.Add(custrow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataDetails\":";
            result += Js.Serialize(detailrows);
            result += ",\n\"iDataCustomers\":";
            result += Js.Serialize(custrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policy_Sp_Ins(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                iQID = new Guid(Data[3]);


            System.String iUID = null;
            if (Data[5].Length != 0)
                iUID = Data[5];


            System.String Name = null;
            if (Data[4].Length != 0)
                Name = Data[4];


            System.String Description = null;
            if (Data[6].Length != 0)
                Description = Data[6];

            System.Guid? PeriodQID = null;
            if (Data[7].Length != 0)
                PeriodQID = new Guid(Data[7]);

            System.DateTime? StartDate = null;
            if (Data[8].Length != 0)
                StartDate = Convert.ToDateTime(Data[8]);

            System.DateTime? EndDate = null;
            if (Data[9].Length != 0)
                EndDate = Convert.ToDateTime(Data[9]);

            System.Boolean? IsActivated = null;
            if (Data[10].Length != 0)
                IsActivated = Convert.ToBoolean(Data[10]);

            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Decimal? Planned = null;
            if (Data[12].Length != 0)
                Planned = Convert.ToDecimal(Data[12]);

            System.Decimal? MotivatePct = null;
            if (Data[13].Length != 0)
                MotivatePct = Convert.ToDecimal(Data[13]);

            System.Decimal? Achievement = null;
            if (Data[14].Length != 0)
                Achievement = Convert.ToDecimal(Data[14]);

            System.Guid? iAccountQID = null;
            if (Data[15].Length != 0)
                iAccountQID = new Guid(Data[15]);

            System.String iEntry = null;
            if (Data[16].Length != 0)
                iEntry = Data[16];

            System.DateTime? iEntryTime = null;
            if (Data[17].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[17]);

            System.String iEntrySystem = null;
            if (Data[18].Length != 0)
                iEntrySystem = Data[18];
            System.Data.DataRow iAcc;

            if (Data[18].Length != 0)
            {
                if (Data[16] != "undefined")
                {
                    iAccountQID = new Guid(Data[18]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iEntryDevice = null;
            if (Data[19].Length != 0)
                iEntryDevice = Data[19];


            System.String iUser = null;
            if (Data[20].Length != 0)
                iUser = Data[20];

            System.Int32? iMessage = null;
            System.String iMessageText = null;

            #endregion

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);


            try
            {
                policies.iTrg_Policies_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   iUID,
                   Name,
                   Description,
                   PeriodQID,
                   StartDate,
                   EndDate,
                   IsActivated,
                   CurrencyQID,
                   Planned,
                   MotivatePct,
                   Achievement,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + policies.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetPolicies(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Sp_Upd(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                iQID = new Guid(Data[3]);


            System.Guid? iQIDOld = null;
            if (Data[3].Length != 0)
                iQIDOld = new Guid(Data[3]);

            System.String iUID = null;
            if (Data[5].Length != 0)
                iUID = Data[5];


            System.String Name = null;
            if (Data[4].Length != 0)
                Name = Data[4];


            System.String Description = null;
            if (Data[6].Length != 0)
                Description = Data[6];

            System.Guid? PeriodQID = null;
            if (Data[7].Length != 0)
                PeriodQID = new Guid(Data[7]);

            System.DateTime? StartDate = null;
            if (Data[8].Length != 0)
                StartDate = Convert.ToDateTime(Data[8]);

            System.DateTime? EndDate = null;
            if (Data[9].Length != 0)
                EndDate = Convert.ToDateTime(Data[9]);

            System.Boolean? IsActivated = null;
            if (Data[9].Length != 0)
                IsActivated = Convert.ToBoolean(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Decimal? Planned = null;
            if (Data[9].Length != 0)
                Planned = Convert.ToDecimal(Data[9]);

            System.Decimal? MotivatePct = null;
            if (Data[9].Length != 0)
                MotivatePct = Convert.ToDecimal(Data[9]);

            System.Decimal? Achievement = null;
            if (Data[9].Length != 0)
                Achievement = Convert.ToDecimal(Data[9]);

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[10].Length != 0)
                iModify = Data[10];

            System.DateTime? iModifyTime = null;
            if (Data[11].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[12]);

            System.String iModifySystem = null;
            if (Data[13].Length != 0)
                iModifySystem = Data[13];
            System.Data.DataRow iAcc;

            if (Data[16].Length != 0)
            {
                if (Data[16] != "undefined")
                {
                    iAccountQID = new Guid(Data[16]);
                }
                else
                    iAccountQID = null;
            }
            else if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iModifyDevice = null;
            if (Data[14].Length != 0)
                iModifyDevice = Data[14];


            System.String iUser = null;
            if (Data[15].Length != 0)
                iUser = Data[15];

            System.Int32? iMessage = null;
            System.String iMessageText = null;


            #endregion

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);


            try
            {
                policies.iTrg_Policies_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   iUID,
                   Name,
                   Description,
                   PeriodQID,
                   StartDate,
                   EndDate,
                   IsActivated,
                   CurrencyQID,
                   Planned,
                   MotivatePct,
                   Achievement,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + policies.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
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
        public string iTrg_Policies_Sp_Del(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                iQID = new Guid(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);


            try
            {
                policies.iTrg_Policies_Sp_Del(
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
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
        public string iTrg_Policies_Sp_Calc(string[] Credential, string[] Data)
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
            if (Data[3].Length != 0)
                iQID = new Guid(Data[3]);


            System.Guid? iAccountQID = null;
            System.String iUser = null;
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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);


            try
            {
                policies.iTrg_Policies_Sp_Calc(
             iSession,
             iLang,
             ref iProcess,
             iQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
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

        string GetPolicies(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ContactQID = null; 
            System.Guid? SectorQID = null;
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

            iCore.Crd.iCrd_Coordinators coordinators = new iCore.Crd.iCrd_Coordinators(Hallmark);

            coordinators.iCrd_Coordinators_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             ContactQID,
             SectorQID,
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


            foreach (System.Data.DataRow dr in coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in coordinators.Columns)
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
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "PeriodQID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "IsActivated": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Planned": result = true; break;
                case "Actual": result = true; break;
                case "MotivatePct": result = true; break;
                case "Achievement": result = true; break;
                case "TimePct": result = true; break;
                case "PlannedTimePct": result = true; break;
                case "ActualTimePct": result = true; break;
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
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptCustomers(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PolicyQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "CustomerQID": result = true; break;
                case "iUID": result = true; break;
                case "StartDate": result = false; break;
                case "EndDate": result = false; break;
                case "IsActivated": result = false; break;
                case "CurrencyQID": result = false; break;
                case "Planned": result = true; break;
                case "Actual": result = true; break;
                case "MotivatePct": result = false; break;
                case "Achievement": result = true; break;
                case "TimePct": result = true; break;
                case "PlannedTimePct": result = true; break;
                case "ActualTimePct": result = true; break;
                case "iAccountQID": result = false; break;
                case "iEntry": result = false; break;
                case "iEntryTime": result = false; break;
                case "iEntrySystem": result = false; break;
                case "iEntryDevice": result = false; break;
                case "iModify": result = false; break;
                case "iModifyTime": result = false; break;
                case "iModifySystem": result = false; break;
                case "iModifyDevice": result = false; break;
                case "iLangiUID": result = false; break;
                case "iAccountQID_Name": result = false; break;
                case "iLangiAccountQID_Name": result = false; break;
                case "CustomerQID_Name": result = false; break;
                case "iLangCustomerQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "PolicyQID_Name": result = true; break;
                case "iLangPolicyQID_Name": result = true; break;
                //case "CustomerQID_Name": result = true; break;
                //case "iLangCustomerQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptCoordinators(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PolicyQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "CoordinatorQID": result = true; break;
                case "iUID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "IsActivated": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Planned": result = true; break;
                case "Actual": result = true; break;
                case "MotivatePct": result = true; break;
                case "Achievement": result = true; break;
                case "TimePct": result = true; break;
                case "PlannedTimePct": result = true; break;
                case "ActualTimePct": result = true; break;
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
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "PolicyQID_Name": result = true; break;
                case "iLangPolicyQID_Name": result = true; break;
                case "CoordinatorQID_Name": result = true; break;
                case "iLangCoordinatorQID_Name": result = true; break;
                case "CoordinatorQID_iUID": result = true; break;
                case "iLangCoordinatorQID_iUID": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptPolicyDetails(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PolicyQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "iUID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "IsActivated": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Planned": result = true; break;
                case "Actual": result = true; break;
                case "MotivatePct": result = true; break;
                case "Achievement": result = true; break;
                case "TimePct": result = true; break;
                case "PlannedTimePct": result = true; break;
                case "ActualTimePct": result = true; break;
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
                case "PolicyQID_Name": result = true; break;
                case "iLangPolicyQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptPeriods(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "PeriodQID": result = true; break;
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
                case "iLangiPath": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptAccounts(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FullName": result = true; break;
                case "iQName": result = true; break;
                case "ZoneQID": result = true; break;
                case "CountryQID": result = true; break;
                case "NationalityQID": result = true; break;
                case "ContactQID": result = true; break;
                case "LogoURL": result = true; break;
                case "NatureQID": result = true; break;
                case "BusinessQID": result = true; break;
                case "TypeQID": result = true; break;
                case "IndustryQID": result = true; break;
                case "SpecialtiesQID": result = true; break;
                case "Status": result = true; break;
                case "LocalCurrencyQID": result = true; break;
                case "TimeZoneID": result = true; break;
                case "WorkerCount": result = true; break;
                case "FoundedYear": result = true; break;
                case "FiscalYearEnd": result = true; break;
                case "Information": result = true; break;
                case "Tags": result = true; break;
                case "Revenue": result = true; break;
                case "RevenueCurrencyQID": result = true; break;
                case "IsActive": result = true; break;
                case "IsApproved": result = true; break;
                case "IsLockedOut": result = true; break;
                case "iDeleted": result = true; break;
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
    }
}
