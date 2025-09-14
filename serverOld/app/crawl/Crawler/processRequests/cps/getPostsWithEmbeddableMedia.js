let { asyncMap, r, writeToFile } = require('../../../../../utils')
let { v4: uuid } = require('uuid')
let { getOriginalPostRecursively } = require('./getOriginalPosts')
const axios = require('axios')

module.exports = async (posts) => {
  return asyncMap(posts, async post => { let postWithEmbeddableMedia = await getPostWithEmbeddableMedia(post); return postWithEmbeddableMedia })
}

const getPostWithEmbeddableMedia = async (post, recursive) => {
  // filetypes
  if (post.url.match(/\.(mp4|webm)/) !== null) return { ...post, media_url: post.url, media_type: 'video', urlProcessing: 'none' }
  if (post.url.match(/\.gif|gifv/) !== null) return { ...post, media_url: post.url, media_type: 'gif', urlProcessing: 'none' }
  if (post.url.match(/\.(png|jpg|jpeg)/) !== null) return { ...post, media_url: post.url, media_type: 'image', urlProcessing: 'none' }
  // reddituploads
  if (post.url.match(/https?:\/\/i\.reddituploads\.com\/\w{32}\?fit=max&h=1536&w=1536&s=\w{32}$/)) return { ...post, media_url: post.url, media_type: 'unknown', urlProcessing: 'none' }
  // youtube
  if (post.url.includes('youtu.be') || post.url.includes('youtube.com')) {
    let id = ''
    let time = post.url.match(/t=[msh\d]{1,9}/) !== null ? '&' + post.url.match(/t=[msh\d]{1,9}/) : ''
    let start = post.url.match(/start=\d+/) !== null ? '&' + post.url.match(/start=\d+/) : ''
    let end = post.url.match(/end=\d+/) !== null ? '&' + post.url.match(/end=\d+/) : ''
    if (post.url.match(/https?:\/\/youtu\.be/) !== null) id = post.url.replace(/https?:\/\/youtu\.be\//g, '').replace(/\?t=[msh\d]{1,9}/g, '')
    if (post.url.match(/https?:\/\/(www\.)?(m.)?youtube\.com\/watch\?v=/) !== null) id = post.url.match(/watch\?v=[a-zA-Z0-9_-]{1,11}/)[0].replace(/watch\?v=/g, '')
    if (post.url.match(/https?:\/\/(www\.)?(m.)?youtube\.com\/embed/) !== null) return {...post, iframe_src: post.url, media_type: 'video', urlProcessing: 'transform'}
    if (post.url.match(/https?:\/\/(www\.)?(m.)?youtube\.com\/attribution_link\?a=/) !== null) id = post.url.replace(/https?:\/\/(www\.)?youtube\.com\/attribution_link\?a=/g, '').split('&')[0]
    if (post.url.match(/&v=[a-zA-Z0-9_-]{1,11}/) !== null) id = post.url.split('&v=')[1].slice(0, 11)
    if (post.url.match(/https?:\/\/(www\.)?(m.)?youtube\.com\/[a-z]{1}\/[a-zA-Z0-9_-]{1,11}/) !== null) id = post.url.replace(/https?:\/\/(www\.)?youtube\.com\/[a-z]\//g, '').slice(0, 11)
    if (post.url.match(/https?:\/\/(www\.)?(m.)?youtube\.com\/shorts/) !== null) id = post.url.replace(/https?:\/\/(www\.)?youtube\.com\/shorts\//g, '').slice(0, 11)
    if (id !== '') return { 
      ...post, 
      iframe_src: "https://www.youtube.com/embed/" + id + time + start + end + (time === '' && end === '' && start === '' ? '?' : '&' ) +'autoplay=1',
      media_type: 'video', 
      urlProcessing: 'transform' 
    }
  }
  // imgur usual
  if (post.url.match(/https?:\/\/(\w*\.)?imgur\.com\/\w{7}$/)) return { ...post, media_type: 'image', media_url: post.url.replace(/(\w\.)*imgur/, 'i.imgur') + '.jpg', urlProcessing: 'transform' }
  // imgur a and gallery
  if (post.url.match(/https?:\/\/(\w*\.)?imgur\.com\/(a|gallery)\/\w{1,7}(\?gallery)?\/?$/)) return { ...post, iframe_src: post.url.replace('\/gallery\/', '\/a\/') + '/embed?pub=true&amp;ref=' + encodeURIComponent(post.url.replace('\/gallery\/', '\/a\/')), media_type: 'image', urlProcessing: 'transform' }
  // imgur t
  if (post.url.match(/https?:\/\/imgur\.com\/(t\/\w*\/)\w{1,7}$/)) return { ...post, iframe_src: post.url.replace('\/gallery\/', '\/a\/') + '/embed?pub=true&amp;ref=' + encodeURIComponent(post.url.replace('\/gallery\/', '\/a\/')), media_type: 'image', urlProcessing: 'transform' }
  // gfycat
  if (post.url.match(/https?:\/\/(\w*\.)?gfycat\.com\/(gifs\/detail\/|fr\/)?(\w|-){1,80}\/?(-\w*)?$/) !== null) return {
    ...post, iframe_src: post.url.replace(/.com\/(gifs\/detail\/|fr\/)?/, '.com/ifr/').replace(/(-\w*)/, ''), media_type: 'gif', urlProcessing: 'transform'
  }
  // giphy
  if (post.url.match(/https?:\/\/giphy\.com\/gifs\/(\w|-)*/)) return { ...post, media_type: 'gif', media_url: "https://media3.giphy.com/media/" + post.url.split('-')[post.url.split.length + 1] + "\/giphy.mp4", urlProcessing: 'transform' }
  // v reddit with media
  if (post.url.match(/https:\/\/v\.redd\.it\/\w{11,12}(1|z)$/) !== null && post.media !== null) return { ...post, media_type: 'video', media_url: post.media.reddit_video.fallback_url, urlProcessing: 'otherProp' }
  // v reddit without media
  if (post.url.match(/https:\/\/v\.redd\.it\/\w{11,12}(1|z)$/) !== null && post.media === null && post.is_video === false) return { ...post, refetch: post.url}/* {
    console.log('recursive ', post.url)
    if (recursive) {
      return null
    } else {
      let html = await axios.get(post.url).then(res => res.data).catch(err => writeToFile(`./app/crawl/tests/processQueries/cps/3/fetchHtmlErr-${uuid()}.json`, { extractedId: id, err }))
      if (!html) {
        return null
      } else {
        let id = html.match(/https:\/\/amp\.reddit\.com\/r\/\w{1,40}\/comments\/\w*\/(\w|_|-)*\/?/)[0].split('\/')[6]
        let postData = await r.getSubmission(id).fetch().catch(err => writeToFile(`./app/crawl/tests/processQueries/cps/3/refetchPost1Err-${id}-${uuid()}.json`, { extractedId: id, err }))
        writeToFile(`./app/crawl/tests/processQueries/cps/3/refetchPost1-${id}-${uuid()}.json`, { extractedId: id, postData })
        if (!postData) {
          return null
        } else {
          let originalPost = getOriginalPostRecursively(postData, [])
          let recursivePost = await getPostWithEmbeddableMedia(originalPost, true)
          return recursivePost
        }
      }
    }
  } */
  // v reddit unviable
  if ((post.url.match(/https:\/\/v\.redd\.it\/\w{11,12}(1|z)$/) !== null && post.media === null && (post.is_video === true || post.selftext_html === "\"[deleted]\"")) || post.removal_reason !== null) return null
  // reddit submission urls
  if (post.url.match(/https:\/\/www\.reddit\.com\/r\/\w{1,40}\/comments\/\w{1,10}\/.*/)) return { ...post, refetch: post.url } /* {
    console.log('recursive ', post.url)
    if (recursive) {
      return null
    } else {
      let id = post.url.split('\/')[6]
      let postData = await r.getSubmission(id).fetch().catch(err => writeToFile(`./app/crawl/tests/processQueries/cps/3/refetchPost1Err-${id}-${uuid()}.json`, { extractedId: id, err }))
      writeToFile(`./app/crawl/tests/processQueries/cps/3/refetchPost2-${id}-${uuid()}.json`, postData)
      if (!postData) {
        return null
      } else {
        let originalPost = getOriginalPostRecursively(postData, [])
        let recursivePost = await getPostWithEmbeddableMedia(originalPost, true)
        return recursivePost
      }
    }
  } */
  if (post.url.match(/https?:\/\/vimeo\.com\/\d*$/)) return { ...post, media_type: 'video', iframe_src: post.url.match(/https?:\/\/vimeo\.com\/\d*$/), urlProcessing: 'transform' }
  if (post.url.match(/https?:\/\/streamable\.com\/\w*$/)) return { ...post, media_type: 'video', iframe_src: post.url, urlProcessing: 'none' }

  if (post.url.match(/https?:.*/)) return { ...post, media_url: post.url, media_type: 'unknown', urlProcessing: 'none' }
}
