using DocumentFormat.OpenXml.Office2010.PowerPoint;
using DocumentFormat.OpenXml.Wordprocessing;
using Org.BouncyCastle.Crypto;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Security;
using System.Web.Services;
using System.Web.Services.Description;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Reports
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Report_Sections : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Report_Sections()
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetOrigin(
                    iQID,
                    CurrencyQID,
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetView(
                    iQID,
                    CurrencyQID,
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





        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Report_Sections_Sp_Qry(string[] Credential, string[] Data)
        //{
        //    string result = "";

        //    #region Security
        //    string MachineName = HttpContext.Current.Server.MachineName;
        //    iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

        //    string ClientHallmark = Credential[0];
        //    string ClientMachineName = Credential[1];
        //    string UserName = Credential[2].Trim();
        //    iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

        //    if (!validateClient.IsValidated())
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
        //        return result;
        //    }


        //    try
        //    {
        //        if (!validateClient.IsUserValidated())
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    try
        //    {
        //        ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
        //        ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
        //        UserName = Credential[2].Trim();
        //        UserName = low.Decrypt(UserName, Hallmark);

        //        if (UserName != HttpContext.Current.User.Identity.Name)
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }
        //    #endregion


        //    languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

        //    #region Paramater
        //    System.Int32 iAffectedRowsNo = 0;
        //    System.Guid? iSession = null;
        //    System.String iLang = this.LanguageCode;
        //    System.Int32? iProcess = null;


        //    System.Guid? ChartQID = null;
        //    if (Data[0].Length != 0)
        //        ChartQID = new Guid(Data[0]);

        //    System.Guid? iQID = null;
        //    if (Data[1].Length != 0)
        //        iQID = new Guid(Data[1]);

        //    System.Guid? iAccountQID = null;
        //    System.String iUser = UserName;
        //    System.Int32? iMessage = null;
        //    System.String iMessageText = null;

        //    System.String Top = null;
        //    if (Data[12].Length != 0)
        //        Top = Data[12];

        //    System.String Where = null;
        //    if (Data[13].Length != 0)
        //        Where = Data[13];


        //    System.String Keyword = null;
        //    if (Data[14].Length != 0)
        //        Keyword = Data[14];


        //    System.String Order = null;
        //    if (Data[15].Length != 0)
        //        Order = Data[15];

        //    System.Data.DataRow iAcc;
        //    if (HttpContext.Current.Session["iAcc"] == null)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
        //        return result;
        //    }
        //    else
        //    {
        //        iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
        //        iAccountQID = (Guid)iAcc["iQID"];
        //    }
        //    #endregion

        //    iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections();

        //    #region Reports
        //    try
        //    {
        //        #region iGld_Report_Sections_Sp_Qry  

        //        _Reports.iGld_Report_Sections_Sp_Qry(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        ChartQID,
        //                                        iQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Top,
        //                                        Where,
        //                                        Keyword,
        //                                        Order);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    JavaScriptSerializer Js = new JavaScriptSerializer();
        //    List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
        //    Dictionary<string, string> row;


        //    foreach (System.Data.DataRow dr in DataTable.Rows)
        //    {
        //        row = new Dictionary<string, string>();

        //        foreach (System.Data.DataColumn dc in dataTable.Columns)
        //        {
        //            if (!Accept(dc.ColumnName))
        //                continue;
        //            row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
        //        }

        //        rows.Add(row);
        //    }
        //    #endregion

        //    #region TotalRecordsNo
        //    int TotalRecordsNo = 0;

        //    try
        //    {
        //        #region iGld_Report_Sections_Fn_Count  
        //        TotalRecordsNo = Reports.iGld_Report_Sections_Fn_Count(null);
        //        #endregion
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion

        //    #region RecordsNo
        //    int RecordsNo = iAffectedRowsNo;
        //    #endregion

        //    #region ResultOfRecords
        //    int? ResultOfRecords = 0;
        //    try
        //    {
        //        #region iGld_Report_Sections_Sp_Qry_Count  
        //        Reports.iGld_Report_Sections_Sp_Qry_Count(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        iQID,
        //                                        ContactQID,
        //                                        JobQID,
        //                                        LocationQID,
        //                                        DepartmentQID,
        //                                        CurrencyQID,
        //                                        ClassQID,
        //                                        CategoryQID,
        //                                        DivisionQID,
        //                                        SectorQID,
        //                                        SectionQID,
        //                                        GroupQID,
        //                                        //iAccountQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Where,
        //                                        Keyword,
        //                                        ref ResultOfRecords);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion



        //    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
        //    result += "\"iData\":";

        //    result += Js.Serialize(rows);
        //    result += ",\"TotalRecordsNo\":";
        //    result += TotalRecordsNo.ToString();
        //    result += ",\"RecordsNo\":";
        //    result += RecordsNo.ToString();
        //    result += ",\"ResultOfRecords\":";
        //    result += ResultOfRecords.ToString();

        //    result += "\n}";

        //    return result;
        //}


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Sections_Sp_Qry(string[] Credential, string[] Data)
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


         


            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? ReportQID = null;
            if (Data[1].Length != 0)
                ReportQID = new Guid(Data[1]);

            System.Guid? SectionQID = null;
            if (Data[2].Length != 0)
                SectionQID = new Guid(Data[2]);

           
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

            iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections();

            #region _Reports
            try
            {
                #region iGld_Report_Sections_Sp_Qry  
                _Reports.iGld_Report_Sections_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                ChartQID,
                                                ReportQID,
                                                SectionQID,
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


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
                #region iGld_Report_Sections_Fn_Count  
                TotalRecordsNo = _Reports.iGld_Report_Sections_Fn_Count(null, null, null);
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
                #region iGld_Report_Sections_Sp_Qry_Count  
                _Reports.iGld_Report_Sections_Fn_Count(
                                                ChartQID,
                                                ReportQID,
                                                SectionQID
                                               
                                               );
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
        public string iGld_Report_Sections_Sp_Ins(string[] Credential, string[] Data)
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

            // ثابتين
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            Func<string[], int, string> SafeGet = (arr, idx) =>
            {
                if (arr == null) return null;
                if (arr.Length <= idx) return null;
                var v = arr[idx];
                if (string.IsNullOrWhiteSpace(v)) return null;
                return v;
            };

            // 0 - ChartQID
            System.Guid? ChartQID = null;
            if (Data != null && Data.Length > 0 && !string.IsNullOrWhiteSpace(Data[0]))
                ChartQID = new System.Guid(Data[0]);

            // 1 - ReportQID
            System.Guid? ReportQID = null;
            if (Data != null && Data.Length > 1 && !string.IsNullOrWhiteSpace(Data[1]))
                ReportQID = new System.Guid(Data[1]);


            System.Guid? SectionQID = null;
            var _iqidStr = SafeGet(Data, 2);
            if (_iqidStr != null)
            {
                if (Guid.TryParse(_iqidStr, out var gI))
                    SectionQID = gI;
                else
                    SectionQID = Guid.NewGuid();
            }
            else
            {
                SectionQID = Guid.NewGuid();
            }

            //// 2 - SectionQID (ref Guid?)
            //System.Guid? SectionQID = null;
            //if (Data != null && Data.Length > 2 && !string.IsNullOrWhiteSpace(Data[2]))
            //    SectionQID = new System.Guid(Data[2]);

            // 3 - SortOrder (int?)
            System.Int32? SortOrder = null;
            if (Data != null && Data.Length > 3 && !string.IsNullOrWhiteSpace(Data[3]))
            {
                if (System.Int32.TryParse(Data[3], out var so))
                    SortOrder = so;
            }

            // 4 - Name
            System.String Name = null;
            if (Data != null && Data.Length > 4 && !string.IsNullOrWhiteSpace(Data[4]))
                Name = Data[4];

            // 5 - Description
            System.String Description = null;
            if (Data != null && Data.Length > 5 && !string.IsNullOrWhiteSpace(Data[5]))
                Description = Data[5];

            // 6 - AccountQID
            System.Guid? AccountQID = null;
            if (Data != null && Data.Length > 6 && !string.IsNullOrWhiteSpace(Data[6]))
                AccountQID = new System.Guid(Data[6]);

            // 7 - CurrencyQID
            System.Guid? CurrencyQID = null;
            if (Data != null && Data.Length > 7 && !string.IsNullOrWhiteSpace(Data[7]))
                CurrencyQID = new System.Guid(Data[7]);

            // 8 - Exchange (byte?)
            System.Byte? Exchange = null;
            if (Data != null && Data.Length > 8 && !string.IsNullOrWhiteSpace(Data[8]))
            {
                if (System.Byte.TryParse(Data[8], out var ex))
                    Exchange = ex;
            }

            // 9 - ExchangeValue (decimal?)
            System.Decimal? ExchangeValue = null;
            if (Data != null && Data.Length > 9 && !string.IsNullOrWhiteSpace(Data[9]))
            {
                if (System.Decimal.TryParse(Data[9], out var exv))
                    ExchangeValue = exv;
            }

            // 10 - AnalyticalQID
            System.Guid? AnalyticalQID = null;
            if (Data != null && Data.Length > 10 && !string.IsNullOrWhiteSpace(Data[10]))
                AnalyticalQID = new System.Guid(Data[10]);

            // 11 - AUnitQID
            System.Guid? AUnitQID = null;
            if (Data != null && Data.Length > 11 && !string.IsNullOrWhiteSpace(Data[11]))
                AUnitQID = new System.Guid(Data[11]);

            // 12 - BankAccountQID
            System.Guid? BankAccountQID = null;
            if (Data != null && Data.Length > 12 && !string.IsNullOrWhiteSpace(Data[12]))
                BankAccountQID = new System.Guid(Data[12]);

            // 13 - GroupQID
            System.Guid? GroupQID = null;
            if (Data != null && Data.Length > 13 && !string.IsNullOrWhiteSpace(Data[13]))
                GroupQID = new System.Guid(Data[13]);

            // 14 - Method
            System.String Method = null;
            if (Data != null && Data.Length > 14 && !string.IsNullOrWhiteSpace(Data[14]))
                Method = Data[14];

            // 15 - Formula
            System.String Formula = null;
            if (Data != null && Data.Length > 15 && !string.IsNullOrWhiteSpace(Data[15]))
                Formula = Data[15];

            // 16 - Impact
            System.String Impact = null;
            if (Data != null && Data.Length > 16 && !string.IsNullOrWhiteSpace(Data[16]))
                Impact = Data[16];

            // 17 - iAccountQID (من السيشن زي ما بتعمل دايمًا)
            System.Guid? iAccountQID = null;
            System.Data.DataRow iAcc;
            if (System.Web.HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)System.Web.HttpContext.Current.Session["iAcc"];
                iAccountQID = (System.Guid)iAcc["iQID"];
            }

            // 18..23 - بيانات الإدخال (entry)
            System.String iEntry = System.Web.HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = System.DateTime.Now;
            System.String iEntrySystem = "DMS-iGLD-Reports";
            System.String iEntryDevice = System.Web.HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            // 24 - message refs
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            #endregion

            iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections();


            try
            {
                #region iGld_Report_Sections_Sp_Ins
                _Reports.iGld_Report_Sections_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ChartQID,
                    ReportQID,
                   ref SectionQID,
                    SortOrder,
                    Name,
                    Description,
                    AccountQID,
                    CurrencyQID,
                    Exchange,
                    ExchangeValue,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
                    GroupQID,
                    Method,
                    Formula,
                    Impact,
                    iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText
                  );
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetReports(ReportQID);
            result += "\n}";
            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Sections_Sp_Upd(string[] Credential, string[] Data)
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

            // 0 - ChartQID
            System.Guid? ChartQID = null;
            if (Data != null && Data.Length > 0 && !string.IsNullOrWhiteSpace(Data[0]))
                ChartQID = new System.Guid(Data[0]);

            // 1 - ChartQIDOld
            System.Guid? ChartQIDOld = null;
            if (Data != null && Data.Length > 1 && !string.IsNullOrWhiteSpace(Data[1]))
                ChartQIDOld = new System.Guid(Data[1]);

            // 2 - ReportQID
            System.Guid? ReportQID = null;
            if (Data != null && Data.Length > 2 && !string.IsNullOrWhiteSpace(Data[2]))
                ReportQID = new System.Guid(Data[2]);

            // 3 - ReportQIDOld
            System.Guid? ReportQIDOld = null;
            if (Data != null && Data.Length > 3 && !string.IsNullOrWhiteSpace(Data[3]))
                ReportQIDOld = new System.Guid(Data[3]);

            // 4 - SectionQID
            System.Guid? SectionQID = null;
            if (Data != null && Data.Length > 4 && !string.IsNullOrWhiteSpace(Data[4]))
                SectionQID = new System.Guid(Data[4]);

            // 5 - SectionQIDOld
            System.Guid? SectionQIDOld = null;
            if (Data != null && Data.Length > 5 && !string.IsNullOrWhiteSpace(Data[5]))
                SectionQIDOld = new System.Guid(Data[5]);

            // 6 - SortOrder
            System.Int32? SortOrder = null;
            if (Data != null && Data.Length > 6 && !string.IsNullOrWhiteSpace(Data[6]))
            {
                if (System.Int32.TryParse(Data[6], out var so))
                    SortOrder = so;
            }

            // 7 - Name
            System.String Name = null;
            if (Data != null && Data.Length > 7 && !string.IsNullOrWhiteSpace(Data[7]))
                Name = Data[7];

            // 8 - Description
            System.String Description = null;
            if (Data != null && Data.Length > 8 && !string.IsNullOrWhiteSpace(Data[8]))
                Description = Data[8];

            // 9 - AccountQID
            System.Guid? AccountQID = null;
            if (Data != null && Data.Length > 9 && !string.IsNullOrWhiteSpace(Data[9]))
                AccountQID = new System.Guid(Data[9]);

            // 10 - CurrencyQID
            System.Guid? CurrencyQID = null;
            if (Data != null && Data.Length > 10 && !string.IsNullOrWhiteSpace(Data[10]))
                CurrencyQID = new System.Guid(Data[10]);

            // 11 - Exchange (byte?)
            System.Byte? Exchange = null;
            if (Data != null && Data.Length > 11 && !string.IsNullOrWhiteSpace(Data[11]))
            {
                if (System.Byte.TryParse(Data[11], out var ex))
                    Exchange = ex;
            }

            // 12 - ExchangeValue (decimal?)
            System.Decimal? ExchangeValue = null;
            if (Data != null && Data.Length > 12 && !string.IsNullOrWhiteSpace(Data[12]))
            {
                if (System.Decimal.TryParse(Data[12], out var exv))
                    ExchangeValue = exv;
            }

            // 13 - AnalyticalQID
            System.Guid? AnalyticalQID = null;
            if (Data != null && Data.Length > 13 && !string.IsNullOrWhiteSpace(Data[13]))
                AnalyticalQID = new System.Guid(Data[13]);

            // 14 - AUnitQID
            System.Guid? AUnitQID = null;
            if (Data != null && Data.Length > 14 && !string.IsNullOrWhiteSpace(Data[14]))
                AUnitQID = new System.Guid(Data[14]);

            // 15 - BankAccountQID
            System.Guid? BankAccountQID = null;
            if (Data != null && Data.Length > 15 && !string.IsNullOrWhiteSpace(Data[15]))
                BankAccountQID = new System.Guid(Data[15]);

            // 16 - GroupQID
            System.Guid? GroupQID = null;
            if (Data != null && Data.Length > 16 && !string.IsNullOrWhiteSpace(Data[16]))
                GroupQID = new System.Guid(Data[16]);

            // 17 - Method
            System.String Method = null;
            if (Data != null && Data.Length > 17 && !string.IsNullOrWhiteSpace(Data[17]))
                Method = Data[17];

            // 18 - Formula
            System.String Formula = null;
            if (Data != null && Data.Length > 18 && !string.IsNullOrWhiteSpace(Data[18]))
                Formula = Data[18];

            // 19 - Impact
            System.String Impact = null;
            if (Data != null && Data.Length > 19 && !string.IsNullOrWhiteSpace(Data[19]))
                Impact = Data[19];

            // 20 - iAccountQID from session
            System.Guid? iAccountQID = null;
            System.Data.DataRow iAcc;
            if (System.Web.HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)System.Web.HttpContext.Current.Session["iAcc"];
                iAccountQID = (System.Guid)iAcc["iQID"];
            }

            // بيانات التعديل
            System.String iModify = System.Web.HttpContext.Current.User.Identity.Name;
            System.DateTime iModifyTime = System.DateTime.Now;
            System.String iModifySystem = "DMS-iGLD-Reports";
            System.String iModifyDevice = System.Web.HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            #endregion

            iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections();


            try
            {
                #region iGLld_Reports_Sp_Upd
                _Reports.iGld_Report_Sections_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   ChartQIDOld,
                   ReportQID,
                   ReportQIDOld,
                   SectionQID,
                   SectionQIDOld,
                   SortOrder,
                   Name,
                   Description,
                   AccountQID,
                   CurrencyQID,
                   Exchange,
                   ExchangeValue,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   GroupQID,
                   Method,
                   Formula,
                   Impact,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
        public string iGld_Report_Sections_Sp_Del(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);





            System.Guid? ReportQID = null;
            if (Data[1].Length != 0)
                ReportQID = new Guid(Data[1]);

            System.Guid? SectionQID = null;
            if (Data[2].Length != 0)
                SectionQID = new Guid(Data[2]);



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

            iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections(Hallmark);


            try
            {
                _Reports.iGld_Report_Sections_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 ChartQID,
                                 ReportQID,
                                 SectionQID,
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

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetReports(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
                                            
                                           
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ChartQID = null;
            System.Guid? ReportQID = null;
            System.Guid? SectionQID = null;
            System.Int32? SID = null;
            System.Guid? AccountQID = null;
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

            iCore.Gld.iGld_Report_Sections _Reports = new iCore.Gld.iGld_Report_Sections();
            #region GetReports
            _Reports.iGld_Report_Sections_Sp_Qry(
                                            ref iAffectedRowsNo,
                                            iSession,
                                            iLang,
                                            ref iProcess,
                                            ChartQID,
                                            ReportQID,
                                            SectionQID,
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


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
                case "Name": result = true; break;
                case "SortOrder": result = true; break;
                case "Description": result = true; break;
                case "ReportType": result = true; break;
                case "LayoutType": result = true; break;
                case "IncludeZeroRows": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyMode": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "Join": result = true; break;
                case "Hiring": result = true; break;
                case "Working": result = true; break;
                case "iAccountQID": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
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
